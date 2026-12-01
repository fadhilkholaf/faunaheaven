import assert from "node:assert/strict";
import test from "node:test";
import { kujiBoxes, kujiDescription } from "../prisma/seed-data/ecokuji";

test("six class boxes with unique slugs", () => {
    assert.equal(kujiBoxes.length, 6);
    const slugs = kujiBoxes.flatMap((box) => [box.slug, ...box.animals.map((animal) => animal.slug)]);
    assert.equal(new Set(slugs).size, slugs.length);
});

test("each box holds 40 tickets (UR 2, SSR 4, SR 8, R 12, N 14) and one MUR last-one prize", () => {
    for (const box of kujiBoxes) {
        const tickets = box.animals.filter((animal) => animal.rarity !== "MUR");
        assert.deepEqual(
            tickets.map((animal) => [animal.rarity, animal.tickets]),
            [["UR", 2], ["SSR", 4], ["SR", 8], ["R", 12], ["N", 14]],
            box.slug,
        );
        assert.equal(tickets.reduce((sum, animal) => sum + animal.tickets, 0), 40);
        assert.equal(box.animals.filter((animal) => animal.rarity === "MUR").length, 1, box.slug);
    }
});

test("FaunaDex description includes the Indonesian IUCN label and threat", () => {
    const komodo = kujiBoxes.flatMap((box) => box.animals).find((animal) => animal.slug === "satwa-komodo")!;
    assert.match(kujiDescription(komodo), /Status IUCN: Rentan \(Vulnerable\)\. Ancaman utama: /);
});
