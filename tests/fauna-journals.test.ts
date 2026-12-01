import assert from "node:assert/strict";
import test from "node:test";
import {
    faunaJournalContent,
    faunaJournalExcerpt,
    faunaJournals,
    iucnGuide,
} from "../prisma/seed-data/fauna-journals";

test("25 fauna articles with unique slugs", () => {
    assert.equal(faunaJournals.length, 25);
    const slugs = faunaJournals.map((entry) => entry.slug);
    assert.equal(new Set(slugs).size, slugs.length);
    for (const slug of slugs) assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
});

test("each article has 5 questions with 4 distinct options and a valid key", () => {
    for (const entry of faunaJournals) {
        assert.equal(entry.questions.length, 5, entry.slug);
        for (const question of entry.questions) {
            assert.equal(question.options.length, 4, question.question);
            assert.equal(new Set(question.options).size, 4, question.question);
            assert.ok(question.answer >= 0 && question.answer < 4);
        }
    }
});

test("content keeps facts, fun fact and recap as separate paragraphs", () => {
    const content = faunaJournalContent(faunaJournals[0]);
    const paragraphs = content.split("\n\n");
    assert.equal(paragraphs.length, faunaJournals[0].paragraphs.length + 3);
    assert.match(paragraphs.at(-2)!, /^Fakta unik:/);
    assert.match(paragraphs.at(-1)!, /^Materi pengingat:/);
});

test("excerpt is the first sentence of the story", () => {
    const komodo = faunaJournals.find((entry) => entry.slug === "fauna-komodo")!;
    assert.equal(
        faunaJournalExcerpt(komodo),
        "Komodo adalah kadal terbesar di dunia yang hanya hidup secara alami di beberapa pulau di Nusa Tenggara Timur.",
    );
});

test("IUCN guide covers all five label groups", () =>
    assert.equal(iucnGuide.length, 5));
