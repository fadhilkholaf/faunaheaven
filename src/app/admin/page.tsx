import type { Metadata } from "next";
import Link from "next/link";
import { Check, Minus, TrendingDown, TrendingUp } from "lucide-react";
import { prisma } from "../../lib/prisma";
import { getAdminResource } from "../../lib/admin/resources";
import {
    OVERVIEW_RANGES,
    getOverview,
    parseRange,
} from "../../lib/admin/overview";
import {
    BarList,
    ColumnChart,
    TrendChart,
} from "../../components/admin/overview-charts";
import { formatDay, formatNumber } from "../../lib/format";

const actionLabels: Record<string, string> = {
    CREATE: "menambahkan",
    UPDATE: "mengubah",
    DELETE: "menghapus",
};

// The layout's title template only applies to child segments, not this page.
export const metadata: Metadata = {
    title: { absolute: "Ringkasan · Admin FaunaHeaven" },
};

function Delta({
    value,
    previous,
    range,
}: {
    value: number;
    previous: number;
    range: number;
}) {
    const period = `vs ${range} hari sebelumnya`;
    if (value === previous)
        return (
            <p className="mt-2 flex items-center gap-1 text-xs text-ink-muted">
                <Minus size={14} aria-hidden /> Sama {period}
            </p>
        );
    const up = value > previous;
    const Icon = up ? TrendingUp : TrendingDown;
    const change = previous
        ? `${up ? "+" : "−"}${formatNumber(Math.round((Math.abs(value - previous) / previous) * 100))}%`
        : `+${formatNumber(value)}`;
    return (
        <p
            className={`mt-2 flex flex-wrap items-center gap-1 text-xs font-semibold ${up ? "text-forest-fg" : "text-coral-fg"}`}
        >
            <Icon size={14} aria-hidden />
            {change}{" "}
            <span className="font-normal text-ink-muted">{period}</span>
        </p>
    );
}

function StatTile({
    label,
    value,
    previous,
    range,
}: {
    label: string;
    value: number;
    previous: number;
    range: number;
}) {
    return (
        <div className="rounded-2xl border border-line bg-surface p-5">
            <p className="text-sm text-ink-muted">{label}</p>
            <p className="mt-1 text-3xl font-semibold text-ink">
                {formatNumber(value)}
            </p>
            <Delta value={value} previous={previous} range={range} />
        </div>
    );
}

function ChartCard({
    title,
    subtitle,
    table,
    children,
    className = "",
}: {
    title: string;
    subtitle?: string;
    table: { head: string[]; rows: Array<Array<string | number>> };
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <section
            className={`rounded-[24px] border border-line bg-surface p-5 sm:p-6 ${className}`}
        >
            <h2 className="font-bold text-ink">{title}</h2>
            {subtitle && (
                <p className="mt-1 text-sm text-ink-muted">{subtitle}</p>
            )}
            <div className="mt-5">{children}</div>
            <details className="mt-5 border-t border-line pt-3 text-sm">
                <summary className="cursor-pointer text-xs font-bold text-forest-fg">
                    Lihat tabel
                </summary>
                <div className="mt-3 max-h-72 overflow-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="text-ink-muted">
                            <tr>
                                {table.head.map((cell, index) => (
                                    <th
                                        key={cell}
                                        className={`py-1.5 font-semibold ${index ? "text-right" : ""}`}
                                    >
                                        {cell}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="text-ink">
                            {table.rows.map((row, rowIndex) => (
                                <tr
                                    key={rowIndex}
                                    className="border-t border-line"
                                >
                                    {row.map((cell, index) => (
                                        <td
                                            key={index}
                                            className={`py-1.5 ${index ? "text-right tabular-nums" : ""}`}
                                        >
                                            {typeof cell === "number"
                                                ? formatNumber(cell)
                                                : cell}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </details>
        </section>
    );
}

export default async function AdminPage({
    searchParams,
}: {
    searchParams: Promise<{ range?: string }>;
}) {
    const range = parseRange((await searchParams).range);
    const [overview, logs] = await Promise.all([
        getOverview(range),
        prisma.adminAuditLog.findMany({
            take: 8,
            orderBy: { createdAt: "desc" },
            include: { user: { select: { name: true } } },
        }),
    ]);
    const { stats, coins, totals } = overview;
    const series = [
        { key: "quizzes", label: "Kuis selesai", color: "var(--fh-series-1)" },
        { key: "draws", label: "Kartu EcoKuji", color: "var(--fh-series-2)" },
        { key: "signups", label: "Pendaftar baru", color: "var(--fh-series-3)" },
    ];
    const answered = overview.scoreDistribution.reduce(
        (sum, item) => sum + item.value,
        0,
    );
    return (
        <section>
            <p className="text-xs font-bold tracking-wider text-coral uppercase">
                Ruang kerja admin
            </p>
            <h1 className="mt-2 font-serif text-4xl text-ink sm:text-5xl">
                Ringkasan FaunaHeaven
            </h1>

            <nav
                aria-label="Rentang waktu"
                className="mt-8 flex flex-wrap items-center gap-2"
            >
                {OVERVIEW_RANGES.map((days) => (
                    <Link
                        key={days}
                        href={`/admin?range=${days}`}
                        scroll={false}
                        aria-current={days === range ? "page" : undefined}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${days === range ? "bg-forest text-white" : "border border-line bg-surface text-ink-soft hover:bg-mint"}`}
                    >
                        {days === range && (
                            <Check size={16} strokeWidth={3} aria-hidden />
                        )}
                        {days} hari terakhir
                    </Link>
                ))}
                <span className="text-xs text-ink-muted">
                    {formatDay(overview.days[0])} –{" "}
                    {formatDay(overview.days[overview.days.length - 1])} (WIB)
                </span>
            </nav>

            <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_2fr]">
                <div className="rounded-[24px] bg-forest p-6 text-white">
                    <p className="text-sm text-white/80">Pengguna aktif</p>
                    <p className="mt-2 font-sans text-6xl font-semibold">
                        {formatNumber(stats.active.value)}
                    </p>
                    <p className="mt-2 text-sm text-white/80">
                        mengerjakan kuis, menarik EcoKuji, atau mendapat koin
                        dalam {range} hari terakhir · sebelumnya{" "}
                        {formatNumber(stats.active.previous)}
                    </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                    <StatTile
                        label="Pendaftar baru"
                        range={range}
                        {...stats.signups}
                    />
                    <StatTile
                        label="Kuis selesai"
                        range={range}
                        {...stats.quizzes}
                    />
                    <StatTile
                        label="Kartu EcoKuji"
                        range={range}
                        {...stats.draws}
                    />
                </div>
            </div>

            <ChartCard
                className="mt-6"
                title="Aktivitas harian"
                subtitle={`Jumlah per hari (WIB), ${range} hari terakhir`}
                table={{
                    head: ["Tanggal", ...series.map((s) => s.label)],
                    rows: overview.trend.map((row) => [
                        formatDay(row.day),
                        row.quizzes,
                        row.draws,
                        row.signups,
                    ]),
                }}
            >
                <TrendChart series={series} data={overview.trend} />
            </ChartCard>

            <div className="mt-6 grid gap-6 lg:grid-cols-2">
                <ChartCard
                    title="Koin masuk per sumber"
                    subtitle={`${formatNumber(coins.earned)} koin masuk · ${formatNumber(coins.spent)} koin dipakai di EcoKuji`}
                    table={{
                        head: ["Sumber", "Koin"],
                        rows: coins.sources.map((item) => [
                            item.label,
                            item.value,
                        ]),
                    }}
                >
                    <BarList
                        items={coins.sources}
                        unit="koin"
                        empty="Belum ada koin yang masuk pada rentang ini."
                    />
                </ChartCard>
                <ChartCard
                    title="Kuis terpopuler"
                    subtitle="Jumlah pengerjaan; arahkan kursor untuk rata-rata skor"
                    table={{
                        head: ["Materi", "Dikerjakan", "Rata-rata skor"],
                        rows: overview.topQuizzes.map((item) => [
                            item.label,
                            item.value,
                            `${item.averageScore.toFixed(1)}/${Math.round(item.averageTotal)}`,
                        ]),
                    }}
                >
                    <BarList
                        items={overview.topQuizzes.map((item) => ({
                            label: item.label,
                            icon: item.icon,
                            value: item.value,
                            detail: `Rata-rata skor ${item.averageScore.toFixed(1)}/${Math.round(item.averageTotal)}`,
                        }))}
                        unit="kali"
                        empty="Belum ada kuis yang dikerjakan pada rentang ini."
                    />
                </ChartCard>
                <ChartCard
                    title="Sebaran skor kuis"
                    subtitle={`${formatNumber(answered)} pengerjaan menurut jumlah jawaban benar`}
                    table={{
                        head: ["Jawaban benar", "Pengerjaan"],
                        rows: overview.scoreDistribution.map((item) => [
                            item.label,
                            item.value,
                        ]),
                    }}
                >
                    <ColumnChart
                        axisLabel="Jawaban benar"
                        items={overview.scoreDistribution.map((item) => ({
                            ...item,
                            detail: `${item.label} benar: ${formatNumber(item.value)} pengerjaan${answered ? ` (${Math.round((item.value / answered) * 100)}%)` : ""}`,
                        }))}
                    />
                </ChartCard>
                <ChartCard
                    title="Box EcoKuji"
                    subtitle="Sisa tiket putaran ini dan putaran yang selesai (Last One dimenangkan)"
                    table={{
                        head: [
                            "Box",
                            "Sisa tiket",
                            "Tiket per putaran",
                            "Putaran selesai",
                        ],
                        rows: overview.boxes.map((box) => [
                            box.title,
                            box.left,
                            box.total,
                            box.rounds,
                        ]),
                    }}
                >
                    <ul className="space-y-4">
                        {overview.boxes.map((box) => (
                            <li key={box.id}>
                                <div className="flex items-baseline justify-between gap-3 text-sm">
                                    <span className="font-semibold text-ink">
                                        {box.title}
                                    </span>
                                    <span className="text-xs text-ink-muted tabular-nums">
                                        <strong className="text-ink">
                                            {formatNumber(box.left)}
                                        </strong>
                                        /{formatNumber(box.total)} tiket ·{" "}
                                        {formatNumber(box.rounds)} putaran
                                        selesai
                                    </span>
                                </div>
                                <div
                                    className="mt-1.5 h-2 overflow-hidden rounded-full bg-series-1/20"
                                    role="meter"
                                    aria-label={`Sisa tiket box ${box.title}`}
                                    aria-valuemin={0}
                                    aria-valuemax={box.total}
                                    aria-valuenow={box.left}
                                >
                                    <div
                                        className="h-full rounded-full bg-series-1"
                                        style={{
                                            width: `${box.total ? (box.left / box.total) * 100 : 0}%`,
                                        }}
                                    />
                                </div>
                            </li>
                        ))}
                    </ul>
                </ChartCard>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {(
                    [
                        ["users", "Total pengguna", totals.users],
                        ["journal", "Materi & kuis", totals.materi],
                        ["faunadex", "Satwa di FaunaDex", totals.fauna],
                        [null, "Kartu dikoleksi pengguna", totals.cards],
                    ] as const
                ).map(([slug, label, count]) => {
                    const body = (
                        <>
                            <span className="block text-2xl font-semibold text-ink">
                                {formatNumber(count)}
                            </span>
                            <span className="mt-1 block text-sm text-ink-muted">
                                {label}
                                {slug ? " →" : ""}
                            </span>
                        </>
                    );
                    return slug ? (
                        <Link
                            key={label}
                            href={`/admin/${slug}`}
                            className="rounded-2xl border border-line bg-surface p-5 hover:border-line-strong"
                        >
                            {body}
                        </Link>
                    ) : (
                        <div
                            key={label}
                            className="rounded-2xl border border-line bg-surface p-5"
                        >
                            {body}
                        </div>
                    );
                })}
            </div>

            <h2 className="mt-12 font-serif text-2xl text-ink">
                Aktivitas admin terbaru
            </h2>
            <div className="mt-4 rounded-2xl border border-line bg-surface">
                {logs.length ? (
                    <ul>
                        {logs.map((log) => (
                            <li
                                key={log.id}
                                className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line px-5 py-3 text-sm last:border-0"
                            >
                                <span className="text-ink">
                                    <strong>{log.user.name}</strong>{" "}
                                    {actionLabels[log.action] ?? log.action}{" "}
                                    {getAdminResource(log.entity)?.singular ??
                                        log.entity}
                                </span>
                                <time
                                    dateTime={log.createdAt.toISOString()}
                                    className="text-xs text-ink-muted"
                                >
                                    {log.createdAt.toLocaleString("id-ID", {
                                        dateStyle: "medium",
                                        timeStyle: "short",
                                        timeZone: "Asia/Jakarta",
                                    })}
                                </time>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="p-6 text-sm text-ink-muted">
                        Belum ada perubahan yang tercatat.
                    </p>
                )}
            </div>
        </section>
    );
}
