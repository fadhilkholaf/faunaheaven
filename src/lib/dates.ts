/**
 * FaunaHeaven's "day" (daily reward, daily missions) follows Indonesian
 * western time (WIB, UTC+7), so resets happen at local midnight rather than
 * at 07:00 WIB as they would with plain UTC dates.
 */
export const APP_TIME_ZONE = "Asia/Jakarta";

const dayFormatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: APP_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
});

/** Calendar day in the app time zone as `YYYY-MM-DD`. */
export function appDayKey(now = new Date()) {
    return dayFormatter.format(now);
}

/**
 * The app-time-zone calendar day as a Date at UTC midnight, which is how
 * Prisma reads and writes `@db.Date` columns.
 */
export function appDay(now = new Date()) {
    return new Date(`${appDayKey(now)}T00:00:00.000Z`);
}
