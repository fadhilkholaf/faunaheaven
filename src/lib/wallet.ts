import type { Prisma } from "../../generated/prisma/client";

/**
 * Ensures the user's wallet exists and takes a row lock on it for the rest of
 * the transaction. Every transaction that reads-then-writes coins (or other
 * per-user reward state) must call this first, so concurrent requests from the
 * same user are serialised and balance/idempotency checks cannot race.
 *
 * Returns the balance as seen under the lock.
 */
export async function lockWallet(tx: Prisma.TransactionClient, userId: string) {
    await tx.wallet.upsert({
        where: { userId },
        create: { userId, coins: 0 },
        update: {},
    });
    const [row] = await tx.$queryRaw<
        Array<{ coins: number }>
    >`SELECT "coins" FROM "Wallet" WHERE "userId" = ${userId} FOR UPDATE`;
    return row.coins;
}
