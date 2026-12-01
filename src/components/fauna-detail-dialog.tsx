"use client";

import Link from "next/link";
import { RarityBadge, rarityNames } from "./rarity-badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";

type FaunaEntry = {
    id: string;
    name: string;
    scientificName: string;
    description: string;
    imageUrl: string;
    habitat: string;
    rarity: string;
};

export function FaunaDetailDialog({ entry, quantity, materiHref }: { entry: FaunaEntry; quantity: number; materiHref?: string }) {
    return <Dialog>
        <DialogTrigger className="mt-3 rounded-full border border-line-strong px-3 py-1.5 text-[11px] font-bold text-forest-fg hover:bg-mint">Lihat detail</DialogTrigger>
        <DialogContent className="w-[calc(100%-2rem)] max-h-[90vh] max-w-4xl overflow-y-auto rounded-[28px] bg-paper p-0 sm:w-[min(90vw,64rem)] sm:max-w-4xl">
            <div className="grid sm:grid-cols-[.9fr_1.1fr]">
                <img src={entry.imageUrl} alt={entry.name} className="h-full min-h-64 w-full object-cover" />
                <div className="p-7 sm:p-9">
                    <DialogHeader><p className="text-xs font-bold uppercase tracking-wider text-coral">Detail fauna</p><DialogTitle className="mt-2 font-serif text-4xl text-ink">{entry.name}</DialogTitle><DialogDescription className="text-sm italic text-ink-muted">{entry.scientificName}</DialogDescription></DialogHeader>
                    <div className="mt-7">
                        <p className="text-xs font-bold uppercase tracking-wider text-forest-fg">Tentang fauna</p>
                        <p className="mt-2 max-h-64 overflow-y-auto pr-3 text-base leading-7 text-ink-soft">{entry.description}</p>
                    </div>
                    <dl className="mt-7 grid grid-cols-2 gap-4 text-sm"><div className="rounded-xl bg-mint p-3"><dt className="text-xs text-ink-muted">Habitat</dt><dd className="mt-1 font-bold text-ink">{entry.habitat}</dd></div><div className="rounded-xl bg-gold-soft p-3"><dt className="text-xs text-gold-fg">Kelangkaan</dt><dd className="mt-1 flex items-center gap-2 font-bold text-gold-fg"><RarityBadge rarity={entry.rarity} />{rarityNames[entry.rarity] ?? entry.rarity}</dd></div></dl>
                    <p className="mt-5 text-sm font-bold text-forest-fg">Koleksimu: {quantity ? `x${quantity}` : "Belum ditemukan"}</p>
                    {materiHref && <Link href={materiHref} className="mt-5 inline-flex rounded-full bg-forest px-5 py-2.5 text-sm font-bold text-white">Baca materinya →</Link>}
                </div>
            </div>
        </DialogContent>
    </Dialog>;
}
