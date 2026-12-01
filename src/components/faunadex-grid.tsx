"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { ConvertDuplicate } from "./convert-duplicate";
import { FaunaDetailDialog } from "./fauna-detail-dialog";
import { RarityBadge } from "./rarity-badge";

export type FaunaCard = {
    id: string;
    slug: string;
    name: string;
    scientificName: string;
    description: string;
    imageUrl: string;
    habitat: string;
    rarity: string;
    quantity: number;
    materiHref?: string;
};

const filters = [
    ["all", "Semua"],
    ["owned", "Terkumpul"],
    ["locked", "Belum"],
] as const;

export function FaunaDexGrid({ cards }: { cards: FaunaCard[] }) {
    const [query, setQuery] = useState("");
    const [filter, setFilter] =
        useState<(typeof filters)[number][0]>("all");
    const needle = query.trim().toLowerCase();
    const shown = cards.filter(
        (card) =>
            (filter === "all" ||
                (filter === "owned" ? card.quantity > 0 : card.quantity === 0)) &&
            `${card.name} ${card.scientificName} ${card.habitat}`
                .toLowerCase()
                .includes(needle),
    );
    return (
        <>
            <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-wrap gap-2">
                    {filters.map(([value, label]) => (
                        <button
                            key={value}
                            type="button"
                            onClick={() => setFilter(value)}
                            aria-pressed={filter === value}
                            className={`rounded-full px-4 py-2 text-xs font-bold transition ${filter === value ? "bg-forest text-white" : "border border-line bg-surface text-ink-soft hover:border-line-strong"}`}
                        >
                            {label}
                        </button>
                    ))}
                </div>
                <div className="relative w-full md:max-w-xs">
                    <Search className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink-muted" />
                    <label htmlFor="faunadex-search" className="sr-only">
                        Cari satwa di FaunaDex
                    </label>
                    <input
                        id="faunadex-search"
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Cari nama, nama ilmiah, atau habitat..."
                        className="w-full rounded-full border border-line bg-surface py-3 pr-5 pl-11 text-sm ring-forest outline-none placeholder:text-ink-muted focus:ring-2"
                    />
                </div>
            </div>
            <p className="mt-4 text-xs text-ink-muted" role="status">
                Menampilkan {shown.length} dari {cards.length} satwa
            </p>
            {shown.length ? (
                <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
                    {shown.map((card) => (
                        <article
                            key={card.id}
                            className={`overflow-hidden rounded-[24px] border border-line bg-surface ${!card.quantity ? "opacity-55 grayscale" : ""}`}
                        >
                            <img
                                src={card.imageUrl}
                                alt={card.name}
                                className="aspect-square w-full object-cover"
                            />
                            <div className="p-4">
                                <div className="flex items-center justify-between gap-2">
                                    <h2 className="font-bold text-ink">
                                        {card.name}
                                    </h2>
                                    <RarityBadge rarity={card.rarity} />
                                </div>
                                <p
                                    className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-ink-muted"
                                    title={card.description}
                                >
                                    {card.description}
                                </p>
                                <p className="mt-2 text-[11px] font-semibold text-ink-muted">
                                    {card.habitat} · {card.scientificName}
                                </p>
                                <p className="mt-2 text-xs font-bold text-forest-fg">
                                    {card.quantity
                                        ? `x${card.quantity} terkumpul`
                                        : "Terkunci"}
                                </p>
                                {card.quantity > 1 && (
                                    <ConvertDuplicate faunaEntryId={card.id} />
                                )}
                                <FaunaDetailDialog
                                    entry={card}
                                    quantity={card.quantity}
                                    materiHref={card.materiHref}
                                />
                            </div>
                        </article>
                    ))}
                </div>
            ) : (
                <div className="mt-4 rounded-[26px] border border-dashed border-line-strong bg-surface p-12 text-center text-ink-muted">
                    Tidak ada satwa yang cocok dengan pencarianmu.
                </div>
            )}
        </>
    );
}
