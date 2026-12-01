import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { faunaJournals } from "../prisma/seed-data/fauna-journals";
import { faunaImages, publicUrl } from "../prisma/seed-data/fauna-images";

test("every materi has a cover and an icon that exist in /public", () => {
    for (const entry of faunaJournals) {
        const images = faunaImages[entry.slug];
        assert.ok(images, `no images for ${entry.slug}`);
        for (const path of [images.cover, images.icon])
            assert.ok(existsSync(join("public", path)), `missing public/${path}`);
    }
    assert.equal(Object.keys(faunaImages).length, faunaJournals.length);
});

test("public URLs are encoded", () =>
    assert.equal(
        publicUrl("cover/burung/jalak putih cover.jpg"),
        "/cover/burung/jalak%20putih%20cover.jpg",
    ));
