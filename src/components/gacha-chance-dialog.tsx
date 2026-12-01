"use client";

import { Info } from "lucide-react";
import { ticketChance } from "../lib/reward-rules";
import { RarityBadge, raritiesDescending, rarityNames } from "./rarity-badge";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "./ui/dialog";

type Prize = {
    id: string;
    stock: number;
    initialStock: number;
    isLastOne: boolean;
    rarity: string;
    faunaEntry: { name: string; imageUrl: string };
};

const percent = (value: number) => `${(value * 100).toFixed(1)}%`;

export function GachaChanceDialog({
    title,
    prizes,
}: {
    title: string;
    prizes: Prize[];
}) {
    const tickets = prizes.filter((prize) => !prize.isLastOne);
    const lastOne = prizes.find((prize) => prize.isLastOne);
    const ticketsLeft = tickets.reduce((sum, prize) => sum + prize.stock, 0);
    const totalTickets = tickets.reduce((sum, prize) => sum + prize.initialStock, 0);
    const sorted = [...tickets].sort(
        (a, b) =>
            raritiesDescending.indexOf(a.rarity as never) -
            raritiesDescending.indexOf(b.rarity as never),
    );
    return (
        <Dialog>
            <DialogTrigger className="inline-flex items-center gap-1.5 rounded-full bg-surface/90 px-3 py-1.5 text-xs font-bold text-forest-fg shadow-sm backdrop-blur hover:bg-surface">
                <Info size={14} /> Rincian peluang
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-[28px] bg-paper sm:w-[min(90vw,42rem)] sm:max-w-2xl">
                <DialogHeader>
                    <p className="text-xs font-bold tracking-wider text-coral uppercase">
                        Rincian tiket & peluang
                    </p>
                    <DialogTitle className="font-serif text-3xl text-ink">
                        Box {title}
                    </DialogTitle>
                    <DialogDescription className="text-ink-muted">
                        Semua tiket yang tersisa punya peluang sama. Peluang =
                        sisa tiket hadiah ÷ seluruh tiket tersisa ({ticketsLeft}/
                        {totalTickets}).
                    </DialogDescription>
                </DialogHeader>
                <ul className="mt-5 space-y-2">
                    {sorted.map((prize) => (
                        <li
                            key={prize.id}
                            className={`flex items-center gap-3 rounded-xl border border-line bg-surface p-2 ${prize.stock ? "" : "opacity-50"}`}
                        >
                            <img
                                src={prize.faunaEntry.imageUrl}
                                alt=""
                                className="size-11 rounded-lg object-cover"
                            />
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-bold text-ink">
                                    {prize.faunaEntry.name}
                                </p>
                                <p className="text-xs text-ink-muted">
                                    {rarityNames[prize.rarity]} · {prize.stock}/
                                    {prize.initialStock} tiket
                                </p>
                            </div>
                            <RarityBadge rarity={prize.rarity} />
                            <span className="w-14 text-right text-sm font-bold text-forest-fg">
                                {percent(ticketChance(prize, ticketsLeft))}
                            </span>
                        </li>
                    ))}
                </ul>
                {lastOne && (
                    <div className="mt-4 flex items-center gap-3 rounded-xl border border-gold-line bg-gold-soft p-3">
                        <img
                            src={lastOne.faunaEntry.imageUrl}
                            alt=""
                            className="size-11 rounded-lg object-cover"
                        />
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-bold text-ink">
                                Last One: {lastOne.faunaEntry.name}
                            </p>
                            <p className="text-xs text-gold-fg">
                                Hadiah untuk penarik tiket terakhir. Setelah itu
                                box terisi ulang.
                            </p>
                        </div>
                        <RarityBadge rarity="MUR" />
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}
