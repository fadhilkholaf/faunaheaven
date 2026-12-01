import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { kujiBoxes, kujiDescription } from "../prisma/seed-data/ecokuji";
import { faunaJournals } from "../prisma/seed-data/fauna-journals";

test("five class boxes covering each materi animal exactly once", () => {
    assert.equal(kujiBoxes.length, 5);
    const slugs = kujiBoxes.flatMap((box) => box.animals.map((animal) => animal.slug));
    assert.equal(new Set(slugs).size, slugs.length);
    assert.deepEqual([...slugs].sort(), faunaJournals.map((entry) => entry.slug).sort());
    for (const box of kujiBoxes)
        for (const animal of box.animals)
            assert.equal(animal.source.group, box.animals[0].source.group, `${animal.slug} in ${box.slug}`);
});

test("each box holds 40 tickets (UR 2, SSR 6, SR 12, N 20) and one MUR last-one prize", () => {
    for (const box of kujiBoxes) {
        const tickets = box.animals.filter((animal) => animal.rarity !== "MUR");
        assert.deepEqual(
            tickets.map((animal) => [animal.rarity, animal.tickets]),
            [["UR", 2], ["SSR", 6], ["SR", 12], ["N", 20]],
            box.slug,
        );
        assert.equal(box.animals.filter((animal) => animal.rarity === "MUR").length, 1, box.slug);
    }
});

test("card art and banner images exist in /public", () => {
    for (const box of kujiBoxes) {
        assert.ok(existsSync(join("public", box.image)), box.image);
        for (const animal of box.animals)
            assert.ok(existsSync(join("public", animal.image)), animal.image);
    }
});

test("FaunaDex description carries the fun fact and IUCN status", () => {
    const komodo = kujiBoxes.flatMap((box) => box.animals).find((animal) => animal.slug === "fauna-komodo")!;
    assert.match(kujiDescription(komodo), /Status IUCN: Terancam Punah \/ Endangered\. Status di Indonesia: /);
});
