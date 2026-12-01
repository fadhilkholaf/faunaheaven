import assert from "node:assert/strict";
import test from "node:test";
import { materiBlocks, materiGroup } from "../src/lib/materi";
import {
    faunaJournalContent,
    faunaJournals,
} from "../prisma/seed-data/fauna-journals";

test("every seeded materi parses into facts, story, fun fact and recap", () => {
    for (const entry of faunaJournals) {
        const blocks = materiBlocks(faunaJournalContent(entry));
        assert.deepEqual(
            blocks.map((block) => block.kind),
            ["facts", "text", "text", "funFact", "recap"],
            entry.slug,
        );
        const facts = blocks[0];
        assert.ok(facts.kind === "facts");
        assert.equal(facts.facts.scientificName, entry.scientificName, entry.slug);
        assert.equal(facts.facts.iucn, entry.iucn, entry.slug);
    }
});

test("free text without the seeded labels stays plain", () => {
    assert.deepEqual(materiBlocks("Satu.\n\nDua."), [
        { kind: "text", text: "Satu." },
        { kind: "text", text: "Dua." },
    ]);
});

test("unknown groups fall back to their own name", () => {
    assert.equal(materiGroup("Aves").label, "Aves (Burung)");
    assert.equal(materiGroup("Mamalia").label, "Mamalia");
});
