import assert from "node:assert/strict";
import test from "node:test";
import { formatDay, formatNumber } from "../src/lib/format";

test("numbers use Indonesian grouping", () =>
    assert.equal(formatNumber(12500), "12.500"));

test("day keys format as short Indonesian dates without shifting the day", () => {
    assert.equal(formatDay("2026-12-01"), "1 Des");
    assert.equal(formatDay("2026-01-31"), "31 Jan");
});
