import type { Prisma } from "../../generated/prisma/client";
import { prisma } from "./prisma";
import { lockWallet } from "./wallet";
import { appDay, appDayKey } from "./dates";
import {
    DAILY_REWARD_COINS,
    drawTicket,
    duplicateConversionCoins,
} from "./reward-rules";
import {
    CoinTransactionType,
    CollectionTransactionType,
    MissionType,
} from "../../generated/prisma/enums";

type WonDraw = Prisma.GachaDrawGetPayload<{
    include: { prize: { include: { faunaEntry: true } } };
}> & { isDuplicate: boolean };

export function dailyRewardReference(date = new Date()) {
    return `daily-reward-${appDayKey(date)}`;
}

export async function claimDailyReward(userId: string) {
    const referenceId = dailyRewardReference();
    return prisma.$transaction(async (tx) => {
        const coins = await lockWallet(tx, userId);
        const existing = await tx.coinTransaction.findUnique({
            where: {
                userId_type_referenceId: {
                    userId,
                    type: CoinTransactionType.DAILY_REWARD,
                    referenceId,
                },
            },
        });
        if (existing)
            return { claimed: true, rewardCoins: 0, coins, referenceId };
        const updatedWallet = await tx.wallet.update({
            where: { userId },
            data: { coins: { increment: DAILY_REWARD_COINS } },
        });
        await tx.coinTransaction.create({
            data: {
                userId,
                type: CoinTransactionType.DAILY_REWARD,
                referenceId,
                amount: DAILY_REWARD_COINS,
                description: "Hadiah harian",
            },
        });
        return {
            claimed: true,
            rewardCoins: DAILY_REWARD_COINS,
            coins: updatedWallet.coins,
            referenceId,
        };
    });
}

function isActive(
    startsAt: Date | null,
    endsAt: Date | null,
    now = new Date(),
) {
    return (!startsAt || startsAt <= now) && (!endsAt || endsAt >= now);
}

export async function spinGacha(
    userId: string,
    bannerId: string,
    count: 1 | 10,
    requestKey: string,
) {
    const result = await prisma.$transaction(async (tx) => {
        // Lock first: serialises concurrent spins (including replays of the
        // same requestKey) so the balance check below cannot be raced.
        const balance = await lockWallet(tx, userId);
        const existing = await tx.gachaDraw.findMany({
            where: { userId, requestKey },
            include: { prize: { include: { faunaEntry: true } } },
            orderBy: { drawIndex: "asc" },
        });
        if (existing.length)
            return {
                duplicate: true,
                draws: existing.map((draw) => ({ ...draw, isDuplicate: false })),
                coins: balance,
            };
        const banner = await tx.gachaBanner.findUnique({
            where: { id: bannerId },
            include: { prizes: { include: { faunaEntry: true } } },
        });
        if (
            !banner ||
            !banner.active ||
            !isActive(banner.startsAt, banner.endsAt)
        )
            throw new Error("BANNER_UNAVAILABLE");
        const cost = count === 10 ? banner.tenSpinCost : banner.spinCost;
        if (balance < cost) throw new Error("INSUFFICIENT_COINS");
        // The box is shared by every player: lock all of its prizes so two
        // spins can never take the same ticket or both win the last one.
        const locked = await tx.$queryRaw<
            Array<{ id: string; stock: number }>
        >`SELECT "id", "stock" FROM "GachaPrize" WHERE "bannerId" = ${bannerId} FOR UPDATE`;
        const lockedStock = new Map(locked.map((row) => [row.id, row.stock]));
        const tickets = banner.prizes
            .filter((prize) => !prize.isLastOne)
            .map((prize) => ({
                ...prize,
                stock: lockedStock.get(prize.id) ?? prize.stock,
            }));
        const lastOne = banner.prizes.find((prize) => prize.isLastOne);
        if (!tickets.some((prize) => prize.initialStock > 0))
            throw new Error("BANNER_UNAVAILABLE");
        const ticketsLeft = () =>
            tickets.reduce((sum, prize) => sum + prize.stock, 0);
        // A new round starts with every ticket back in the box.
        const refill = () => {
            for (const prize of tickets) prize.stock = prize.initialStock;
        };
        if (ticketsLeft() === 0) refill();

        const perDrawCost = count === 10 ? Math.ceil(cost / 10) : cost;
        const draws: WonDraw[] = [];
        let drawIndex = 0;
        const award = async (
            prize: (typeof banner.prizes)[number],
            drawCost: number,
        ) => {
            const owned = await tx.userCollection.findUnique({
                where: {
                    userId_faunaEntryId: {
                        userId,
                        faunaEntryId: prize.faunaEntryId,
                    },
                },
                select: { quantity: true },
            });
            const draw = await tx.gachaDraw.create({
                data: {
                    userId,
                    bannerId,
                    prizeId: prize.id,
                    requestKey,
                    drawIndex: drawIndex++,
                    quantity: 1,
                    cost: drawCost,
                },
                include: { prize: { include: { faunaEntry: true } } },
            });
            await tx.userCollection.upsert({
                where: {
                    userId_faunaEntryId: {
                        userId,
                        faunaEntryId: prize.faunaEntryId,
                    },
                },
                create: {
                    userId,
                    faunaEntryId: prize.faunaEntryId,
                    quantity: 1,
                },
                update: { quantity: { increment: 1 } },
            });
            await tx.collectionTransaction.create({
                data: {
                    userId,
                    faunaEntryId: prize.faunaEntryId,
                    type: CollectionTransactionType.WON,
                },
            });
            draws.push({ ...draw, isDuplicate: Boolean(owned?.quantity) });
        };
        for (let i = 0; i < count; i++) {
            const prize = drawTicket(tickets);
            prize.stock -= 1;
            await award(prize, perDrawCost);
            if (ticketsLeft() === 0) {
                // Whoever takes the final ticket also wins the last-one prize.
                if (lastOne) await award(lastOne, 0);
                refill();
            }
        }
        // Absolute writes are safe: the rows are locked until commit.
        for (const prize of tickets)
            await tx.gachaPrize.update({
                where: { id: prize.id },
                data: { stock: prize.stock },
            });
        const wallet = await tx.wallet.update({
            where: { userId },
            data: { coins: { decrement: cost } },
        });
        await tx.coinTransaction.create({
            data: {
                userId,
                type: CoinTransactionType.GACHA_SPIN,
                referenceId: requestKey,
                amount: -cost,
                description: `${count}x EcoKuji ${banner.title}`,
            },
        });
        return { duplicate: false, draws, coins: wallet.coins };
    });
    if (!result.duplicate) {
        await incrementMission(userId, MissionType.GACHA_SPIN);
        await incrementMission(
            userId,
            MissionType.COLLECTION_ADD,
            result.draws.length,
        );
    }
    return result;
}

export async function convertDuplicate(userId: string, faunaEntryId: string) {
    return prisma.$transaction(async (tx) => {
        await lockWallet(tx, userId);
        const fauna = await tx.faunaEntry.findUnique({
            where: { id: faunaEntryId },
            select: { rarity: true, name: true },
        });
        if (!fauna) throw new Error("FAUNA_NOT_FOUND");
        // Conditional decrement: never takes the last copy, even under races.
        const taken = await tx.userCollection.updateMany({
            where: { userId, faunaEntryId, quantity: { gte: 2 } },
            data: { quantity: { decrement: 1 } },
        });
        if (taken.count === 0) throw new Error("NOT_ENOUGH_DUPLICATES");
        const coins = duplicateConversionCoins(fauna.rarity);
        await tx.wallet.update({
            where: { userId },
            data: { coins: { increment: coins } },
        });
        const conversion = await tx.collectionTransaction.create({
            data: {
                userId,
                faunaEntryId,
                type: CollectionTransactionType.CONVERTED,
                quantity: 1,
            },
        });
        await tx.coinTransaction.create({
            data: {
                userId,
                type: CoinTransactionType.DUPLICATE_CONVERSION,
                referenceId: conversion.id,
                amount: coins,
                description: `Converted duplicate ${fauna.name}`,
            },
        });
        return { coins };
    });
}

export async function giftDuplicate(
    userId: string,
    recipientUserId: string,
    faunaEntryId: string,
) {
    if (recipientUserId === userId) throw new Error("INVALID_RECIPIENT");
    return prisma.$transaction(async (tx) => {
        const recipient = await tx.user.findUnique({
            where: { id: recipientUserId },
            select: { id: true },
        });
        if (!recipient) throw new Error("RECIPIENT_NOT_FOUND");
        const taken = await tx.userCollection.updateMany({
            where: { userId, faunaEntryId, quantity: { gte: 2 } },
            data: { quantity: { decrement: 1 } },
        });
        if (taken.count === 0) throw new Error("NOT_ENOUGH_DUPLICATES");
        await tx.userCollection.upsert({
            where: {
                userId_faunaEntryId: { userId: recipient.id, faunaEntryId },
            },
            create: { userId: recipient.id, faunaEntryId, quantity: 1 },
            update: { quantity: { increment: 1 } },
        });
        await tx.collectionTransaction.createMany({
            data: [
                {
                    userId,
                    faunaEntryId,
                    type: CollectionTransactionType.GIFT_SENT,
                    targetUserId: recipient.id,
                },
                {
                    userId: recipient.id,
                    faunaEntryId,
                    type: CollectionTransactionType.GIFT_RECEIVED,
                    targetUserId: userId,
                },
            ],
        });
        return { gifted: true };
    });
}

export async function redeemPromo(userId: string, rawCode: string) {
    return prisma.$transaction(async (tx) => {
        await lockWallet(tx, userId);
        const code = await tx.promoCode.findUnique({
            where: { code: rawCode.trim().toUpperCase() },
        });
        if (!code || !code.active || !isActive(code.startsAt, code.endsAt))
            throw new Error("PROMO_INVALID");
        const existing = await tx.promoRedemption.findUnique({
            where: { userId_promoCodeId: { userId, promoCodeId: code.id } },
        });
        if (existing) throw new Error("PROMO_ALREADY_REDEEMED");
        // Conditional increment enforces maxRedemptions across all users.
        const reserved = await tx.promoCode.updateMany({
            where: {
                id: code.id,
                ...(code.maxRedemptions !== null
                    ? { redemptionCount: { lt: code.maxRedemptions } }
                    : {}),
            },
            data: { redemptionCount: { increment: 1 } },
        });
        if (reserved.count === 0) throw new Error("PROMO_EXHAUSTED");
        await tx.promoRedemption.create({
            data: {
                userId,
                promoCodeId: code.id,
                rewardCoins: code.rewardCoins,
            },
        });
        await tx.wallet.update({
            where: { userId },
            data: { coins: { increment: code.rewardCoins } },
        });
        await tx.coinTransaction.create({
            data: {
                userId,
                type: CoinTransactionType.PROMO_REWARD,
                referenceId: code.id,
                amount: code.rewardCoins,
                description: `Promo code ${code.code}`,
            },
        });
        return { coins: code.rewardCoins };
    });
}

export async function claimMission(userId: string, missionId: string) {
    return prisma.$transaction(async (tx) => {
        await lockWallet(tx, userId);
        const today = appDay();
        const mission = await tx.dailyMission.findUnique({
            where: { id: missionId },
        });
        if (!mission || !mission.active) throw new Error("MISSION_NOT_FOUND");
        const progress = await tx.userMissionProgress.findUnique({
            where: {
                userId_missionId_missionDate: {
                    userId,
                    missionId,
                    missionDate: today,
                },
            },
        });
        if (!progress || progress.progress < mission.target)
            throw new Error("MISSION_INCOMPLETE");
        if (progress.claimedAt) throw new Error("MISSION_ALREADY_CLAIMED");
        await tx.userMissionProgress.update({
            where: { id: progress.id },
            data: { claimedAt: new Date() },
        });
        await tx.wallet.update({
            where: { userId },
            data: { coins: { increment: mission.rewardCoins } },
        });
        await tx.coinTransaction.create({
            data: {
                userId,
                type: CoinTransactionType.MISSION_REWARD,
                referenceId: `${missionId}-${appDayKey()}`,
                amount: mission.rewardCoins,
                description: mission.title,
            },
        });
        return { coins: mission.rewardCoins };
    });
}

export async function incrementMission(
    userId: string,
    type: MissionType,
    amount = 1,
) {
    const today = appDay();
    const missions = await prisma.dailyMission.findMany({
        where: { active: true, type },
    });
    for (const mission of missions) {
        const key = {
            userId_missionId_missionDate: {
                userId,
                missionId: mission.id,
                missionDate: today,
            },
        };
        await prisma.userMissionProgress.upsert({
            where: key,
            create: {
                userId,
                missionId: mission.id,
                missionDate: today,
                progress: Math.min(amount, mission.target),
            },
            update: { progress: { increment: amount } },
        });
        // Clamp so progress never exceeds the target.
        await prisma.userMissionProgress.updateMany({
            where: { ...key.userId_missionId_missionDate, progress: { gt: mission.target } },
            data: { progress: mission.target },
        });
    }
}
