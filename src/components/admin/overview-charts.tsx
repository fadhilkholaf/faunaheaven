"use client";

import { useEffect, useRef, useState } from "react";
import { formatDay, formatNumber } from "../../lib/format";

/** A clean axis maximum (1, 2, 5 × 10^n) and evenly spaced ticks. */
function niceTicks(max: number, count = 4) {
    if (max <= 0) return [0, 1];
    const rough = max / count;
    const power = 10 ** Math.floor(Math.log10(rough));
    const step =
        [1, 2, 5, 10].map((m) => m * power).find((s) => s >= rough) ?? power * 10;
    const stepInt = Math.max(1, Math.round(step));
    const top = Math.ceil(max / stepInt) * stepInt;
    return Array.from({ length: top / stepInt + 1 }, (_, i) => i * stepInt);
}

function useWidth<T extends HTMLElement>() {
    const ref = useRef<T>(null);
    const [width, setWidth] = useState(0);
    useEffect(() => {
        const node = ref.current;
        if (!node) return;
        const observer = new ResizeObserver(([entry]) =>
            setWidth(Math.floor(entry.contentRect.width)),
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, []);
    return [ref, width] as const;
}

export type Series = { key: string; label: string; color: string };

/** Line chart over days: one axis, crosshair + tooltip, legend, end labels. */
export function TrendChart({
    series,
    data,
}: {
    series: Series[];
    data: Array<{ day: string } & Record<string, number | string>>;
}) {
    const [ref, width] = useWidth<HTMLDivElement>();
    const [active, setActive] = useState<number | null>(null);
    const height = 240;
    const pad = { top: 12, right: 96, bottom: 28, left: 40 };
    const plotW = Math.max(0, width - pad.left - pad.right);
    const plotH = height - pad.top - pad.bottom;
    const max = Math.max(
        0,
        ...data.flatMap((row) => series.map((s) => Number(row[s.key]))),
    );
    const ticks = niceTicks(max);
    const top = ticks[ticks.length - 1];
    const x = (index: number) =>
        pad.left + (data.length > 1 ? (index / (data.length - 1)) * plotW : plotW / 2);
    const y = (value: number) => pad.top + plotH - (value / top) * plotH;
    const last = data.length - 1;

    // End labels only where they don't collide; the legend covers the rest.
    const ends = series
        .map((s) => ({ ...s, value: Number(data[last]?.[s.key] ?? 0) }))
        .map((s) => ({ ...s, y: y(s.value) }))
        .sort((a, b) => a.y - b.y);
    const labelled = new Set<string>();
    let lastY = -Infinity;
    for (const end of ends)
        if (end.y - lastY >= 16) {
            labelled.add(end.key);
            lastY = end.y;
        }

    const xLabels = [0, Math.floor(last / 2), last].filter(
        (value, index, all) => all.indexOf(value) === index,
    );

    function pick(clientX: number, rect: DOMRect) {
        const offset = clientX - rect.left - pad.left;
        const index = Math.round((offset / Math.max(1, plotW)) * last);
        setActive(Math.min(last, Math.max(0, index)));
    }

    const row = active !== null ? data[active] : null;
    return (
        <div>
            <ul className="mb-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-ink-muted">
                {series.map((s) => (
                    <li key={s.key} className="flex items-center gap-2">
                        <span
                            className="h-0.5 w-4 rounded-full"
                            style={{ background: s.color }}
                            aria-hidden
                        />
                        {s.label}
                    </li>
                ))}
            </ul>
            <div ref={ref} className="relative">
                {width > 0 && (
                    <svg
                        width={width}
                        height={height}
                        role="img"
                        aria-label={`Grafik harian: ${series.map((s) => s.label).join(", ")}. Gunakan panah kiri/kanan untuk membaca nilai per hari.`}
                        tabIndex={0}
                        className="block touch-none outline-none focus-visible:ring-2 focus-visible:ring-forest"
                        onPointerMove={(event) =>
                            pick(event.clientX, event.currentTarget.getBoundingClientRect())
                        }
                        onPointerLeave={() => setActive(null)}
                        onFocus={() => setActive((value) => value ?? last)}
                        onBlur={() => setActive(null)}
                        onKeyDown={(event) => {
                            if (event.key === "ArrowLeft")
                                setActive((value) => Math.max(0, (value ?? last) - 1));
                            if (event.key === "ArrowRight")
                                setActive((value) => Math.min(last, (value ?? 0) + 1));
                        }}
                    >
                        {ticks.map((tick) => (
                            <g key={tick}>
                                <line
                                    x1={pad.left}
                                    x2={pad.left + plotW}
                                    y1={y(tick)}
                                    y2={y(tick)}
                                    stroke={
                                        tick === 0
                                            ? "var(--fh-line-strong)"
                                            : "var(--fh-line)"
                                    }
                                    strokeWidth={1}
                                    shapeRendering="crispEdges"
                                />
                                <text
                                    x={pad.left - 8}
                                    y={y(tick)}
                                    dy="0.32em"
                                    textAnchor="end"
                                    className="fill-ink-muted text-[11px] tabular-nums"
                                >
                                    {formatNumber(tick)}
                                </text>
                            </g>
                        ))}
                        {xLabels.map((index) => (
                            <text
                                key={index}
                                x={x(index)}
                                y={height - 8}
                                textAnchor={
                                    index === 0 ? "start" : index === last ? "end" : "middle"
                                }
                                className="fill-ink-muted text-[11px]"
                            >
                                {formatDay(data[index].day)}
                            </text>
                        ))}
                        {active !== null && (
                            <line
                                x1={x(active)}
                                x2={x(active)}
                                y1={pad.top}
                                y2={pad.top + plotH}
                                stroke="var(--fh-line-strong)"
                                strokeWidth={1}
                            />
                        )}
                        {series.map((s) => (
                            <polyline
                                key={s.key}
                                fill="none"
                                stroke={s.color}
                                strokeWidth={2}
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                points={data
                                    .map((d, i) => `${x(i)},${y(Number(d[s.key]))}`)
                                    .join(" ")}
                            />
                        ))}
                        {series.map((s) => {
                            const index = active ?? last;
                            return (
                                <circle
                                    key={s.key}
                                    cx={x(index)}
                                    cy={y(Number(data[index][s.key]))}
                                    r={4}
                                    fill={s.color}
                                    stroke="var(--fh-surface)"
                                    strokeWidth={2}
                                />
                            );
                        })}
                        {ends
                            .filter((end) => labelled.has(end.key))
                            .map((end) => (
                                <text
                                    key={end.key}
                                    x={x(last) + 10}
                                    y={end.y}
                                    dy="0.32em"
                                    className="fill-ink text-[11px]"
                                >
                                    <tspan className="font-bold">
                                        {formatNumber(end.value)}
                                    </tspan>
                                    <tspan className="fill-ink-muted"> {end.label}</tspan>
                                </text>
                            ))}
                    </svg>
                )}
                {row && active !== null && (
                    <div
                        className="pointer-events-none absolute top-2 z-10 min-w-36 rounded-xl border border-line bg-surface px-3 py-2 text-xs shadow-lg"
                        style={
                            x(active) > width / 2
                                ? { right: width - x(active) + 12 }
                                : { left: x(active) + 12 }
                        }
                        role="status"
                    >
                        <p className="mb-1 font-semibold text-ink-muted">
                            {formatDay(row.day)}
                        </p>
                        {series.map((s) => (
                            <p key={s.key} className="flex items-center gap-2">
                                <span
                                    className="h-0.5 w-3 rounded-full"
                                    style={{ background: s.color }}
                                    aria-hidden
                                />
                                <span className="font-bold text-ink tabular-nums">
                                    {formatNumber(Number(row[s.key]))}
                                </span>
                                <span className="text-ink-muted">{s.label}</span>
                            </p>
                        ))}
                    </div>
                )}
                {width === 0 && <div style={{ height }} />}
            </div>
        </div>
    );
}

export type BarItem = {
    label: string;
    value: number;
    detail?: string;
    icon?: string | null;
};

/** Ranked horizontal bars, one series: value at the tip, detail on hover/focus. */
export function BarList({
    items,
    unit,
    empty,
}: {
    items: BarItem[];
    unit?: string;
    empty: string;
}) {
    const [active, setActive] = useState<number | null>(null);
    if (!items.length)
        return <p className="py-8 text-center text-sm text-ink-muted">{empty}</p>;
    const max = Math.max(...items.map((item) => item.value), 1);
    return (
        <ul className="space-y-3">
            {items.map((item, index) => (
                <li
                    key={item.label}
                    tabIndex={0}
                    onPointerEnter={() => setActive(index)}
                    onPointerLeave={() => setActive(null)}
                    onFocus={() => setActive(index)}
                    onBlur={() => setActive(null)}
                    className="relative grid grid-cols-[minmax(0,9rem)_1fr] items-center gap-3 rounded-lg py-0.5 outline-none focus-visible:ring-2 focus-visible:ring-forest sm:grid-cols-[minmax(0,12rem)_1fr]"
                >
                    <span className="flex min-w-0 items-center gap-2">
                        {item.icon && (
                            <img
                                src={item.icon}
                                alt=""
                                className="size-6 shrink-0 rounded-full object-cover"
                            />
                        )}
                        <span className="truncate text-sm text-ink" title={item.label}>
                            {item.label}
                        </span>
                    </span>
                    <span className="flex items-center gap-2">
                        <span
                            className={`h-3 rounded-r-[4px] bg-series-1 transition-opacity ${active !== null && active !== index ? "opacity-50" : ""}`}
                            style={{ width: `${(item.value / max) * 80}%`, minWidth: 2 }}
                        />
                        <span className="text-xs font-bold text-ink tabular-nums">
                            {formatNumber(item.value)}
                            {unit ? ` ${unit}` : ""}
                        </span>
                    </span>
                    {active === index && item.detail && (
                        <span
                            role="status"
                            className="pointer-events-none absolute -top-9 right-0 z-10 rounded-xl border border-line bg-surface px-3 py-1.5 text-xs text-ink-muted shadow-lg"
                        >
                            {item.detail}
                        </span>
                    )}
                </li>
            ))}
        </ul>
    );
}

/** Ordered columns from one baseline: value on the cap, detail on hover/focus. */
export function ColumnChart({
    items,
    axisLabel,
}: {
    items: BarItem[];
    axisLabel: string;
}) {
    const [active, setActive] = useState<number | null>(null);
    const max = Math.max(...items.map((item) => item.value), 1);
    return (
        <div>
            <div className="flex h-44 items-end gap-2 border-b border-line-strong">
                {items.map((item, index) => (
                    <div
                        key={item.label}
                        tabIndex={0}
                        aria-label={`${axisLabel} ${item.label}: ${formatNumber(item.value)}`}
                        onPointerEnter={() => setActive(index)}
                        onPointerLeave={() => setActive(null)}
                        onFocus={() => setActive(index)}
                        onBlur={() => setActive(null)}
                        className="relative flex h-full flex-1 flex-col items-center justify-end outline-none focus-visible:ring-2 focus-visible:ring-forest"
                    >
                        <span className="mb-1 text-xs font-bold text-ink tabular-nums">
                            {item.value ? formatNumber(item.value) : ""}
                        </span>
                        <span
                            className={`w-full max-w-6 rounded-t-[4px] bg-series-1 transition-opacity ${active !== null && active !== index ? "opacity-50" : ""}`}
                            style={{
                                height: `${(item.value / max) * 80}%`,
                                minHeight: item.value ? 2 : 0,
                            }}
                        />
                        {active === index && item.detail && (
                            <span
                                role="status"
                                className="pointer-events-none absolute -top-2 z-10 -translate-y-full rounded-xl border border-line bg-surface px-3 py-1.5 text-xs whitespace-nowrap text-ink-muted shadow-lg"
                            >
                                {item.detail}
                            </span>
                        )}
                    </div>
                ))}
            </div>
            <div className="mt-2 flex gap-2">
                {items.map((item) => (
                    <span
                        key={item.label}
                        className="flex-1 text-center text-[11px] text-ink-muted tabular-nums"
                    >
                        {item.label}
                    </span>
                ))}
            </div>
            <p className="mt-1 text-center text-[11px] text-ink-muted">{axisLabel}</p>
        </div>
    );
}
