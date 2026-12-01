import assert from "node:assert/strict";
import test from "node:test";
import { appDay, appDayKey, appDayRange } from "../src/lib/dates";

test("the app day follows Jakarta time (UTC+7), not UTC", () => {
    // 23:59 WIB on 1 Dec is still 1 Dec.
    assert.equal(appDayKey(new Date("2026-12-01T16:59:00Z")), "2026-12-01");
    // 00:00 WIB on 2 Dec — UTC is still on 1 Dec, but the app day has rolled.
    assert.equal(appDayKey(new Date("2026-12-01T17:00:00Z")), "2026-12-02");
});

test("appDay returns UTC midnight for @db.Date columns", () => {
    assert.equal(
        appDay(new Date("2026-12-01T18:30:00Z")).toISOString(),
        "2026-12-02T00:00:00.000Z",
    );
});

test("appDayRange covers the last N Jakarta days and the period before", () => {
    // 01:00 WIB on 2 Dec.
    const { keys, start, previousStart } = appDayRange(
        3,
        new Date("2026-12-01T18:00:00Z"),
    );
    assert.deepEqual(keys, ["2026-11-30", "2026-12-01", "2026-12-02"]);
    assert.equal(start.toISOString(), "2026-11-29T17:00:00.000Z");
    assert.equal(previousStart.toISOString(), "2026-11-26T17:00:00.000Z");
});
