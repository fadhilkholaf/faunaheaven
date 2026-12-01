import assert from "node:assert/strict";
import test from "node:test";
import {
    duplicateConversionCoins,
    effectivePrizeWeight,
    pickWeighted,
    quizReward,
} from "../src/lib/reward-rules";

test("perfect quiz earns the highest reward", () =>
    assert.equal(quizReward(3, 3), 50));
test("passing quiz earns the middle reward", () =>
    assert.equal(quizReward(2, 3), 25));
test("low score earns the participation reward", () =>
    assert.equal(quizReward(1, 3), 10));
test("empty quiz cannot mint coins", () => assert.equal(quizReward(0, 0), 0));

test("commons are boosted 5x, other rarities keep their weight", () => {
    assert.equal(effectivePrizeWeight({ weight: 2, rarity: "COMMON" }), 10);
    assert.equal(effectivePrizeWeight({ weight: 2, rarity: "LEGENDARY" }), 2);
    assert.equal(effectivePrizeWeight({ weight: -3, rarity: "RARE" }), 0);
});

test("pickWeighted selects proportionally to weight", () => {
    const pool = [
        { id: "a", weight: 1 },
        { id: "b", weight: 3 },
    ];
    assert.equal(pickWeighted(pool, () => 0).id, "a");
    assert.equal(pickWeighted(pool, () => 0.24).id, "a");
    assert.equal(pickWeighted(pool, () => 0.25).id, "b");
    assert.equal(pickWeighted(pool, () => 0.999).id, "b");
});

test("pickWeighted never picks a zero-weight item when others exist", () => {
    const pool = [
        { id: "empty", weight: 0 },
        { id: "real", weight: 5 },
    ];
    assert.equal(pickWeighted(pool, () => 0).id, "real");
});

test("pickWeighted rejects an empty pool", () =>
    assert.throws(() => pickWeighted([]), /EMPTY_POOL/));

test("duplicate conversion pays more for rarer cards", () => {
    assert.equal(duplicateConversionCoins("COMMON"), 10);
    assert.equal(duplicateConversionCoins("LEGENDARY"), 150);
});
