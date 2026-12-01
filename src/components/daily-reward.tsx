"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { DAILY_REWARD_COINS } from "../lib/reward-rules";

export function DailyReward({ claimed }: { claimed: boolean }) {
    const router = useRouter();
    const [busy, setBusy] = useState(false);
    const [done, setDone] = useState(claimed);
    const [message, setMessage] = useState("");

    async function claim() {
        setBusy(true);
        const response = await fetch("/api/rewards/daily", { method: "POST" });
        const body = await response.json();
        if (response.ok) {
            setDone(true);
            setMessage(body.data.rewardCoins ? `+${body.data.rewardCoins} koin masuk ke dompetmu.` : "Hadiah hari ini sudah diambil.");
            router.refresh();
        } else setMessage(body.error?.message ?? "Hadiah harian belum dapat diambil.");
        setBusy(false);
    }

    return <section className="mt-8 rounded-[24px] border border-gold-line bg-gold-soft p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div><p className="text-xs font-bold uppercase tracking-wider text-gold-fg">Hadiah harian</p><h2 className="mt-2 text-xl font-bold text-gold-fg">Kembali setiap hari, dapatkan {DAILY_REWARD_COINS} koin</h2><p className="mt-1 text-sm text-gold-fg">Satu klaim untuk setiap hari.</p></div>
            <button type="button" onClick={claim} disabled={busy || done} className="rounded-full bg-coral px-5 py-3 text-sm font-bold text-on-coral disabled:cursor-not-allowed disabled:opacity-60">{busy ? "Mengambil..." : done ? "Sudah diambil" : "Ambil hadiah"}</button>
        </div>
        {message && <p role="status" className="mt-4 text-sm font-semibold text-gold-fg">{message}</p>}
    </section>;
}
