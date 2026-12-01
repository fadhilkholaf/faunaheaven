import assert from "node:assert/strict";
import test from "node:test";
import {
    adminResources,
    adminSchema,
    getAdminResource,
} from "../src/lib/admin/resources";

const promos = getAdminResource("promos")!;
const questions = getAdminResource("questions")!;
const faqs = getAdminResource("faqs")!;

test("every resource has unique key, fields and at least one column", () => {
    const keys = adminResources.map((resource) => resource.key);
    assert.equal(new Set(keys).size, keys.length);
    for (const resource of adminResources) {
        assert.ok(resource.columns.length > 0, resource.key);
        const names = resource.fields.map((field) => field.name);
        assert.equal(new Set(names).size, names.length, resource.key);
    }
});

test("create requires every field", () => {
    const result = adminSchema(faqs, "create").safeParse({
        question: "Apa itu FaunaHeaven?",
    });
    assert.equal(result.success, false);
});

test("promo codes are normalised to upper case and nullable limits accept null", () => {
    const result = adminSchema(promos, "create").parse({
        code: "hutan-2026",
        rewardCoins: 50,
        maxRedemptions: null,
        active: true,
        startsAt: null,
        endsAt: "2026-12-31T16:59:00.000Z",
    });
    assert.equal(result.code, "HUTAN-2026");
    assert.equal(result.maxRedemptions, null);
    assert.ok(result.endsAt instanceof Date);
});

test("invalid codes, slugs and negative coins are rejected", () => {
    assert.equal(
        adminSchema(promos, "update").safeParse({ code: "no spaces!" }).success,
        false,
    );
    assert.equal(
        adminSchema(promos, "update").safeParse({ rewardCoins: 0 }).success,
        false,
    );
    assert.equal(
        adminSchema(getAdminResource("journal")!, "update").safeParse({
            slug: "Not A Slug",
        }).success,
        false,
    );
});

test("updates accept a subset but reject unknown fields", () => {
    const schema = adminSchema(faqs, "update");
    assert.equal(schema.safeParse({ position: 3 }).success, true);
    assert.equal(schema.safeParse({ id: "x", position: 3 }).success, false);
});

test("users can only have name and role edited", () => {
    const schema = adminSchema(getAdminResource("users")!, "update");
    assert.equal(schema.safeParse({ role: "ADMIN" }).success, true);
    assert.equal(schema.safeParse({ email: "a@b.co" }).success, false);
    assert.equal(schema.safeParse({ role: "OWNER" }).success, false);
});

test("quiz questions need at least two options", () => {
    const schema = adminSchema(questions, "update");
    assert.equal(schema.safeParse({ options: ["Hanya satu"] }).success, false);
    assert.equal(schema.safeParse({ options: ["Ya", "Tidak"] }).success, true);
});

test("image fields accept https URLs and /public paths, nothing else", () => {
    const schema = adminSchema(getAdminResource("journal")!, "update");
    assert.equal(schema.safeParse({ imageUrl: "https://example.com/a.jpg" }).success, true);
    assert.equal(schema.safeParse({ imageUrl: "/cover/ikan/wader%20goa.jpeg" }).success, true);
    assert.equal(schema.safeParse({ imageUrl: "javascript:alert(1)" }).success, false);
    assert.equal(schema.safeParse({ imageUrl: "//evil.example/a.jpg" }).success, false);
    assert.equal(schema.safeParse({ iconUrl: null }).success, true);
});
