import assert from "node:assert/strict";
import test from "node:test";
import {
    drawTicket,
    duplicateConversionCoins,
    pickWeighted,
    quizReward,
    ticketChance,
} from "../src/lib/reward-rules";

test("perfect quiz earns the highest reward", () =>
    assert.equal(quizReward(3, 3), 50));
test("passing quiz earns the middle reward", () =>
    assert.equal(quizReward(2, 3), 25));
test("low score earns the participation reward", () =>
    assert.equal(quizReward(1, 3), 10));
test("empty quiz cannot mint coins", () => assert.equal(quizReward(0, 0), 0));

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

test("pickWeighted rejects an empty pool", () =>
    assert.throws(() => pickWeighted([]), /EMPTY_POOL/));

const box = [
    { id: "ur", stock: 2, isLastOne: false },
    { id: "n", stock: 0, isLastOne: false },
    { id: "r", stock: 6, isLastOne: false },
    { id: "mur", stock: 1, isLastOne: true },
];

test("each remaining ticket is equally likely; empty and last-one prizes are skipped", () => {
    assert.equal(drawTicket(box, () => 0).id, "ur");
    assert.equal(drawTicket(box, () => 0.24).id, "ur");
    assert.equal(drawTicket(box, () => 0.25).id, "r");
    assert.equal(drawTicket(box, () => 0.999).id, "r");
});

test("an empty box cannot be drawn from", () =>
    assert.throws(
        () => drawTicket([{ stock: 0, isLastOne: false }, { stock: 1, isLastOne: true }]),
        /EMPTY_POOL/,
    ));

test("chance is remaining stock over remaining tickets", () => {
    assert.equal(ticketChance(box[0], 8), 0.25);
    assert.equal(ticketChance(box[3], 8), 0);
    assert.equal(ticketChance(box[0], 0), 0);
});

test("duplicate conversion pays more for rarer cards", () => {
    assert.equal(duplicateConversionCoins("N"), 5);
    assert.equal(duplicateConversionCoins("MUR"), 40);
});
