// Pure reward rules shared by the server and client. No database access here,
// so everything in this file is safe to import from client components and is
// covered by unit tests.

export const RARITIES = ["N", "R", "SR", "SSR", "UR", "MUR"] as const;
export type Rarity = (typeof RARITIES)[number];

export const DAILY_REWARD_COINS = 25;

export function quizReward(score: number, total: number) {
    if (total <= 0) return 0;
    if (score === total) return 50;
    if (score >= Math.ceil(total / 2)) return 25;
    return 10;
}

/**
 * Picks an item proportionally to `weight`. `random` must return a value in
 * [0, 1) and is injectable for tests.
 */
export function pickWeighted<T extends { weight: number }>(
    items: T[],
    random: () => number = Math.random,
): T {
    if (!items.length) throw new Error("EMPTY_POOL");
    const total = items.reduce((sum, item) => sum + item.weight, 0);
    let cursor = random() * total;
    for (const item of items) {
        cursor -= item.weight;
        if (cursor < 0) return item;
    }
    return items[items.length - 1];
}

/**
 * EcoKuji is a fixed ticket box: every remaining ticket is equally likely, so
 * a prize's chance is its remaining stock over all remaining tickets. The
 * last-one prize is never drawn directly.
 */
export function drawTicket<T extends { stock: number; isLastOne: boolean }>(
    prizes: T[],
    random: () => number = Math.random,
): T {
    const pool = prizes
        .filter((prize) => !prize.isLastOne && prize.stock > 0)
        .map((prize) => ({ prize, weight: prize.stock }));
    return pickWeighted(pool, random).prize;
}

/** Chance (0–1) of drawing each prize on the next ticket. */
export function ticketChance(
    prize: { stock: number; isLastOne: boolean },
    ticketsLeft: number,
) {
    if (prize.isLastOne || ticketsLeft <= 0) return 0;
    return prize.stock / ticketsLeft;
}

const conversionCoins: Record<Rarity, number> = {
    N: 5,
    R: 8,
    SR: 12,
    SSR: 18,
    UR: 25,
    MUR: 40,
};

export function duplicateConversionCoins(rarity: Rarity) {
    return conversionCoins[rarity];
}
