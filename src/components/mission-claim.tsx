"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export function MissionClaim({
    missionId,
    ready,
}: {
    missionId: string;
    ready: boolean;
}) {
    const [message, setMessage] = useState("");
    const [claimed, setClaimed] = useState(false);
    const [busy, setBusy] = useState(false);
    const router = useRouter();
    async function claim() {
        setBusy(true);
        const response = await fetch("/api/missions/claim", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ missionId }),
        });
        const body = await response.json();
        if (response.ok) {
            setClaimed(true);
            setMessage(`Berhasil diklaim +${body.data.coins} koin`);
            router.refresh();
        } else setMessage(body.error?.message ?? "Belum siap");
        setBusy(false);
    }
    return (
        <div>
            {!claimed && <button
                disabled={!ready || busy}
                onClick={claim}
                className="rounded-full bg-forest px-4 py-2 text-xs font-bold text-white disabled:bg-mint disabled:text-ink-soft"
            >
                {busy ? "Mengklaim..." : "Klaim hadiah"}
            </button>}
            {claimed && <span className="text-forest-fg">Diklaim</span>}
            {message && (
                <p className="mt-2 text-xs text-forest-fg">{message}</p>
            )}
        </div>
    );
}
