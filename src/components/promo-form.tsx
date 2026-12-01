"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function PromoForm() {
    const router = useRouter();
    const [code, setCode] = useState("");
    const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(
        null,
    );
    const [busy, setBusy] = useState(false);

    async function redeem(event: React.FormEvent) {
        event.preventDefault();
        if (!code.trim() || busy) return;
        setBusy(true);
        const response = await fetch("/api/promos/redeem", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ code }),
        }).catch(() => null);
        const body = await response?.json().catch(() => null);
        setBusy(false);
        if (response?.ok) {
            setMessage({ ok: true, text: `Berhasil ditukar! +${body.data.coins} koin.` });
            setCode("");
            router.refresh();
        } else
            setMessage({
                ok: false,
                text: body?.error?.message ?? "Tidak dapat menukar kode.",
            });
    }

    return (
        <form onSubmit={redeem} className="flex flex-wrap gap-3">
            <input
                aria-label="Kode promo"
                value={code}
                onChange={(event) => setCode(event.target.value)}
                placeholder="Masukkan kode promo"
                autoCapitalize="characters"
                className="min-w-0 flex-1 rounded-full border border-line-strong bg-paper px-5 py-3 uppercase outline-none placeholder:normal-case focus:ring-2 focus:ring-forest"
            />
            <button
                type="submit"
                disabled={busy || !code.trim()}
                className="rounded-full bg-forest px-5 py-3 text-sm font-bold text-white disabled:opacity-60"
            >
                {busy ? "Menukar..." : "Tukar"}
            </button>
            {message && (
                <span
                    role="status"
                    className={`basis-full text-sm font-semibold ${message.ok ? "text-forest-fg" : "text-coral-fg"}`}
                >
                    {message.text}
                </span>
            )}
        </form>
    );
}
