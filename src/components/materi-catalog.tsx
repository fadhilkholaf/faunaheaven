"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock3, Search } from "lucide-react";
import { materiGroup, materiGroups } from "../lib/materi";

type Materi = {
    id: string;
    slug: string;
    title: string;
    group: string;
    excerpt: string;
    imageUrl: string;
    readingMin: number;
};

export function MateriCatalog({ items }: { items: Materi[] }) {
    const [query, setQuery] = useState("");
    const [group, setGroup] = useState("all");
    const known = Object.keys(materiGroups);
    const groups = [
        "all",
        ...Array.from(new Set(items.map((item) => item.group))).sort(
            (a, b) =>
                (known.indexOf(a) + 1 || 99) - (known.indexOf(b) + 1 || 99),
        ),
    ];
    const filtered = items.filter(
        (item) =>
            (group === "all" || item.group === group) &&
            `${item.title} ${item.excerpt} ${item.group}`
                .toLowerCase()
                .includes(query.toLowerCase()),
    );
    return (
        <>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div className="flex flex-wrap gap-2">
                    {groups.map((item) => (
                        <button
                            key={item}
                            type="button"
                            onClick={() => setGroup(item)}
                            aria-pressed={group === item}
                            className={`rounded-full px-4 py-2 text-xs font-bold transition ${group === item ? "bg-forest text-white" : "border border-line bg-surface text-ink-soft hover:border-line-strong"}`}
                        >
                            {item === "all"
                                ? "Semua"
                                : `${materiGroup(item).icon} ${materiGroup(item).label}`}
                        </button>
                    ))}
                </div>
                <div className="relative w-full md:max-w-xs">
                    <Search className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink-muted" />
                    <label htmlFor="materi-search" className="sr-only">
                        Cari materi
                    </label>
                    <input
                        id="materi-search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Cari satwa..."
                        className="w-full rounded-full border border-line bg-surface py-3 pr-5 pl-11 text-sm ring-forest outline-none placeholder:text-ink-muted focus:ring-2"
                    />
                </div>
            </div>
            {filtered.length ? (
                <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
                    {filtered.map((item) => (
                        <Link
                            key={item.id}
                            href={`/materi/${item.slug}`}
                            className="group overflow-hidden rounded-[26px] border border-line bg-surface transition hover:-translate-y-1 hover:shadow-[0_18px_35px_rgba(57,87,68,.1)]"
                        >
                            <div className="relative aspect-[1.45] overflow-hidden bg-mint">
                                <img
                                    src={item.imageUrl}
                                    alt={item.title}
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                />
                                <span className="absolute top-4 left-4 rounded-full bg-surface/90 px-3 py-1 text-[10px] font-bold tracking-wider text-forest-fg uppercase">
                                    {materiGroup(item.group).label}
                                </span>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-ink">
                                    {item.title}
                                </h3>
                                <p className="mt-2 line-clamp-2 text-sm leading-6 text-ink-muted">
                                    {item.excerpt}
                                </p>
                                <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-sm font-bold text-forest-fg">
                                    <span className="flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
                                        <Clock3 size={14} /> {item.readingMin}{" "}
                                        menit baca
                                    </span>
                                    <span className="flex items-center gap-1">
                                        Baca materi <ArrowRight size={16} />
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            ) : (
                <div className="mt-9 rounded-[26px] border border-dashed border-line-strong bg-surface p-12 text-center text-ink-muted">
                    Belum ada materi yang cocok dengan pencarianmu.
                </div>
            )}
        </>
    );
}
