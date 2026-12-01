"use client";

import { effectivePrizeWeight } from "../lib/reward-rules";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";

type Prize = { stock: number; weight: number; rarity: string; faunaEntry: { name: string; imageUrl: string } };

const rarityOrder = ["LEGENDARY", "EPIC", "RARE", "COMMON"];
const rarityLabels: Record<string, string> = { LEGENDARY: "Legendaris", EPIC: "Epik", RARE: "Langka", COMMON: "Umum" };

export function GachaChanceDialog({ title, imageUrl, prizes }: { title: string; imageUrl: string; prizes: Prize[] }) {
    const available = prizes.filter((prize) => prize.stock > 0);
    const weighted = available.map((prize) => ({ ...prize, effectiveWeight: effectivePrizeWeight(prize) }));
    const totalWeight = weighted.reduce((sum, prize) => sum + prize.effectiveWeight, 0);
    const percent = (value: number) => totalWeight ? `${((value / totalWeight) * 100).toFixed(1)}%` : "0%";
    const rarityChances = rarityOrder.map((rarity) => ({ rarity, chance: percent(weighted.filter((prize) => prize.rarity === rarity).reduce((sum, prize) => sum + prize.effectiveWeight, 0)) })).filter((item) => item.chance !== "0%" );

    return <Dialog>
        <DialogTrigger className="block w-full cursor-pointer text-left"><img src={imageUrl} alt={title} className="aspect-[16/9] w-full object-cover transition duration-300 hover:brightness-90" /><span className="sr-only">Lihat peluang {title}</span></DialogTrigger>
        <DialogContent className="max-h-[90vh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-[28px] bg-paper sm:w-[min(90vw,48rem)] sm:max-w-3xl">
            <DialogHeader><p className="text-xs font-bold uppercase tracking-wider text-coral">Peluang EcoKuji</p><DialogTitle className="font-serif text-3xl text-ink">{title}</DialogTitle><DialogDescription className="text-ink-muted">Peluang dihitung dari bobot hadiah dan hanya mencakup koleksi yang stoknya masih tersedia.</DialogDescription></DialogHeader>
            <div className="mt-5 grid gap-3 sm:grid-cols-4">{rarityChances.map((item) => <div key={item.rarity} className="rounded-2xl bg-mint p-4"><p className="text-xs font-bold uppercase text-ink-muted">{rarityLabels[item.rarity]}</p><p className="mt-2 text-2xl font-bold text-forest-fg">{item.chance}</p></div>)}</div>
            <div className="mt-7"><h3 className="font-bold text-ink">Koleksi yang tersedia</h3><div className="mt-3 grid max-h-72 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">{weighted.map((prize) => <div key={prize.faunaEntry.name} className="flex items-center gap-3 rounded-xl border border-line bg-surface p-2"><img src={prize.faunaEntry.imageUrl} alt="" className="size-12 rounded-lg object-cover" /><div className="min-w-0 flex-1"><p className="truncate text-sm font-bold text-ink">{prize.faunaEntry.name}</p><p className="text-xs text-ink-muted">{rarityLabels[prize.rarity] ?? prize.rarity.toLowerCase()} · {percent(prize.effectiveWeight)}</p></div><span className="text-[10px] font-semibold text-ink-muted">Stok {prize.stock}</span></div>)}</div></div>
        </DialogContent>
    </Dialog>;
}
