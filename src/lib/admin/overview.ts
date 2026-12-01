// Server-only: aggregates for the admin overview. Every query is bucketed by
// app (Jakarta) calendar day and scoped to the selected range.
import { Prisma } from "../../../generated/prisma/client";
import { prisma } from "../prisma";
import { appDayRange } from "../dates";

export const OVERVIEW_RANGES = [7, 30, 90] as const;
export type OverviewRange = (typeof OVERVIEW_RANGES)[number];

export function parseRange(value: string | undefined): OverviewRange {
    const days = Number(value);
    return (OVERVIEW_RANGES as readonly number[]).includes(days)
        ? (days as OverviewRange)
        : 30;
}

const coinTypeLabels: Record<string, string> = {
    QUIZ_REWARD: "Kuis",
    DAILY_REWARD: "Hadiah harian",
    MISSION_REWARD: "Misi harian",
    PROMO_REWARD: "Kode promo",
    DUPLICATE_CONVERSION: "Tukar duplikat",
    COURSE_REWARD: "Kursus (lama)",
    ADJUSTMENT: "Penyesuaian",
    GACHA_SPIN: "EcoKuji",
};

// Timestamps are stored as UTC without a zone; convert before taking the date.
const localDay = Prisma.sql`to_char((("createdAt" AT TIME ZONE 'UTC') AT TIME ZONE 'Asia/Jakarta')::date, 'YYYY-MM-DD')`;
const since = (start: Date) =>
    Prisma.sql`"createdAt" >= (${start.toISOString()}::timestamptz AT TIME ZONE 'UTC')`;

async function dailyCounts(table: string, start: Date) {
    const rows = await prisma.$queryRaw<Array<{ day: string; n: number }>>`
        SELECT ${localDay} AS day, count(*)::int AS n
        FROM ${Prisma.raw(`"${table}"`)}
        WHERE ${since(start)}
        GROUP BY 1`;
    return new Map(rows.map((row) => [row.day, row.n]));
}

async function activeUsers(from: Date, to?: Date) {
    const upper = to
        ? Prisma.sql`AND "createdAt" < (${to.toISOString()}::timestamptz AT TIME ZONE 'UTC')`
        : Prisma.empty;
    const [row] = await prisma.$queryRaw<Array<{ n: number }>>`
        SELECT count(DISTINCT "userId")::int AS n FROM (
            SELECT "userId", "createdAt" FROM "QuizAttempt"
            UNION ALL SELECT "userId", "createdAt" FROM "GachaDraw"
            UNION ALL SELECT "userId", "createdAt" FROM "CoinTransaction"
        ) activity
        WHERE ${since(from)} ${upper}`;
    return row?.n ?? 0;
}

export async function getOverview(range: OverviewRange) {
    const { keys, start, previousStart } = appDayRange(range);
    const current = { gte: start };
    const previous = { gte: previousStart, lt: start };

    const [
        signupsByDay,
        quizzesByDay,
        drawsByDay,
        active,
        activeBefore,
        signups,
        signupsBefore,
        quizzes,
        quizzesBefore,
        draws,
        drawsBefore,
        coinsIn,
        coinsOut,
        topQuizzes,
        scores,
        banners,
        lastOnes,
        totals,
    ] = await Promise.all([
        dailyCounts("user", start),
        dailyCounts("QuizAttempt", start),
        dailyCounts("GachaDraw", start),
        activeUsers(start),
        activeUsers(previousStart, start),
        prisma.user.count({ where: { createdAt: current } }),
        prisma.user.count({ where: { createdAt: previous } }),
        prisma.quizAttempt.count({ where: { createdAt: current } }),
        prisma.quizAttempt.count({ where: { createdAt: previous } }),
        prisma.gachaDraw.count({ where: { createdAt: current } }),
        prisma.gachaDraw.count({ where: { createdAt: previous } }),
        prisma.coinTransaction.groupBy({
            by: ["type"],
            where: { createdAt: current, amount: { gt: 0 } },
            _sum: { amount: true },
        }),
        prisma.coinTransaction.aggregate({
            where: { createdAt: current, amount: { lt: 0 } },
            _sum: { amount: true },
        }),
        prisma.quizAttempt.groupBy({
            by: ["journalId"],
            where: { createdAt: current },
            _count: { _all: true },
            _avg: { score: true, total: true },
            orderBy: { _count: { journalId: "desc" } },
            take: 8,
        }),
        prisma.quizAttempt.groupBy({
            by: ["score"],
            where: { createdAt: current },
            _count: { _all: true },
            orderBy: { score: "asc" },
        }),
        prisma.gachaBanner.findMany({
            where: { active: true },
            orderBy: { createdAt: "asc" },
            select: {
                id: true,
                title: true,
                prizes: {
                    select: { stock: true, initialStock: true, isLastOne: true },
                },
            },
        }),
        prisma.gachaDraw.groupBy({
            by: ["bannerId"],
            where: { prize: { isLastOne: true } },
            _count: { _all: true },
        }),
        Promise.all([
            prisma.user.count(),
            prisma.journal.count(),
            prisma.faunaEntry.count(),
            prisma.userCollection.aggregate({ _sum: { quantity: true } }),
        ]),
    ]);

    const titles = new Map(
        (
            await prisma.journal.findMany({
                where: { id: { in: topQuizzes.map((row) => row.journalId) } },
                select: { id: true, title: true, iconUrl: true },
            })
        ).map((row) => [row.id, row]),
    );
    const rounds = new Map(lastOnes.map((row) => [row.bannerId, row._count._all]));
    const maxScore = Math.max(5, ...scores.map((row) => row.score));
    const scoreCounts = new Map(scores.map((row) => [row.score, row._count._all]));

    return {
        range,
        days: keys,
        trend: keys.map((day) => ({
            day,
            signups: signupsByDay.get(day) ?? 0,
            quizzes: quizzesByDay.get(day) ?? 0,
            draws: drawsByDay.get(day) ?? 0,
        })),
        stats: {
            active: { value: active, previous: activeBefore },
            signups: { value: signups, previous: signupsBefore },
            quizzes: { value: quizzes, previous: quizzesBefore },
            draws: { value: draws, previous: drawsBefore },
        },
        coins: {
            earned: coinsIn.reduce((sum, row) => sum + (row._sum.amount ?? 0), 0),
            spent: Math.abs(coinsOut._sum.amount ?? 0),
            sources: coinsIn
                .map((row) => ({
                    label: coinTypeLabels[row.type] ?? row.type,
                    value: row._sum.amount ?? 0,
                }))
                .filter((row) => row.value > 0)
                .sort((a, b) => b.value - a.value),
        },
        topQuizzes: topQuizzes.map((row) => ({
            label: titles.get(row.journalId)?.title ?? "(dihapus)",
            icon: titles.get(row.journalId)?.iconUrl ?? null,
            value: row._count._all,
            averageScore: row._avg.score ?? 0,
            averageTotal: row._avg.total ?? 0,
        })),
        scoreDistribution: Array.from({ length: maxScore + 1 }, (_, score) => ({
            label: String(score),
            value: scoreCounts.get(score) ?? 0,
        })),
        boxes: banners.map((banner) => {
            const tickets = banner.prizes.filter((prize) => !prize.isLastOne);
            return {
                id: banner.id,
                title: banner.title,
                left: tickets.reduce((sum, prize) => sum + prize.stock, 0),
                total: tickets.reduce((sum, prize) => sum + prize.initialStock, 0),
                rounds: rounds.get(banner.id) ?? 0,
            };
        }),
        totals: {
            users: totals[0],
            materi: totals[1],
            fauna: totals[2],
            cards: totals[3]._sum.quantity ?? 0,
        },
    };
}

export type Overview = Awaited<ReturnType<typeof getOverview>>;
