import assert from "node:assert/strict";
import test from "node:test";
import { whatsappUrl } from "../src/lib/site";

test("WhatsApp link accepts local and international formats", () => {
    const expected = "https://wa.me/6281234567890?text=Halo";
    assert.equal(whatsappUrl("Halo", "6281234567890"), expected);
    assert.equal(whatsappUrl("Halo", "+62 812-3456-7890"), expected);
    assert.equal(whatsappUrl("Halo", "0812 3456 7890"), expected);
});

test("WhatsApp link is hidden when no number is configured", () => {
    assert.equal(whatsappUrl("Halo", undefined), null);
    assert.equal(whatsappUrl("Halo", ""), null);
});
