import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import {
    kujiBoxes,
    legacyKuji,
    materiAnimalSlugs,
} from "../prisma/seed-data/ecokuji";

const animals = kujiBoxes.flatMap((box) => box.animals);

test("six class boxes; every materi animal appears exactly once", () => {
    assert.equal(kujiBoxes.length, 6);
    const slugs = animals.map((animal) => animal.slug);
    assert.equal(new Set(slugs).size, slugs.length);
    for (const slug of materiAnimalSlugs) assert.ok(slugs.includes(slug), slug);
});

test("each box holds 40 tickets and exactly one MUR last-one prize", () => {
    for (const box of kujiBoxes) {
        const tickets = box.animals.filter((animal) => animal.rarity !== "MUR");
        assert.equal(tickets.reduce((sum, animal) => sum + animal.tickets, 0), 40, box.slug);
        assert.ok(tickets.every((animal) => animal.tickets > 0), box.slug);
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

test("new card slugs never collide with slugs the seed deletes", () => {
    for (const animal of animals)
        assert.ok(!legacyKuji.fauna.includes(animal.slug), animal.slug);
    for (const box of kujiBoxes)
        assert.ok(!legacyKuji.banners.includes(box.slug), box.slug);
});

test("descriptions carry the IUCN status", () => {
    const komodo = animals.find((animal) => animal.slug === "fauna-komodo")!;
    assert.match(komodo.description, /Status IUCN: Terancam Punah \/ Endangered\./);
    const badak = animals.find((animal) => animal.slug === "fauna-badak-jawa")!;
    assert.match(badak.description, /Status IUCN: Kritis \/ Critically Endangered\. Ancaman utama: /);
});
