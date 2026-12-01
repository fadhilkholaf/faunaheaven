// Indonesian number/date formatting, shared by server and client components.

const numberFormat = new Intl.NumberFormat("id-ID");
export const formatNumber = (value: number) => numberFormat.format(value);

const dayFormat = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
});

/** "2026-12-01" -> "1 Des" (the key is already a Jakarta calendar day). */
export const formatDay = (key: string) =>
    dayFormat.format(new Date(`${key}T00:00:00Z`));
