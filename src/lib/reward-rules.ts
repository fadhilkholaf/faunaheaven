// Pure reward rules shared by the server and client. No database access here,
// so everything in this file is safe to import from client components and is
// covered by unit tests.

type Rarity = "COMMON" | "RARE" | "EPIC" | "LEGENDARY";

export const DAILY_REWARD_COINS = 25;

export function quizReward(score: number, total: number) {
    if (total <= 0) return 0;
    if (score === total) return 50;
    if (score >= Math.ceil(total / 2)) return 25;
    return 10;
}

/** Commons are boosted 5x so banners feel generous; the chance dialog uses the same rule. */
export function effectivePrizeWeight(prize: { weight: number; rarity: string }) {
    return Math.max(0, prize.weight) * (prize.rarity === "COMMON" ? 5 : 1);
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

const conversionCoins: Record<Rarity, number> = {
    COMMON: 10,
    RARE: 25,
    EPIC: 60,
    LEGENDARY: 150,
};

export function duplicateConversionCoins(rarity: Rarity) {
    return conversionCoins[rarity];
}
