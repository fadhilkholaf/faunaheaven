"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export function ModuleComplete({
    courseId,
    moduleId,
    complete,
}: {
    courseId: string;
    moduleId: string;
    complete: boolean;
}) {
    const [done, setDone] = useState(complete);
    const [message, setMessage] = useState("");
    const [busy, setBusy] = useState(false);
    const router = useRouter();
    async function mark() {
        if (busy) return;
        setBusy(true);
        const response = await fetch("/api/learning/complete", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ courseId, moduleId }),
        });
        const result = await response.json();
        if (response.ok) {
            setDone(true);
            router.refresh();
            if (result.data.isComplete) {
                setMessage(
                    result.data.rewardCoins
                        ? `Kursus selesai — ${result.data.rewardCoins} koin ditambahkan ke dompetmu.`
                        : "Kursus selesai — hadiah kursus ini sudah pernah kamu terima.",
                );
                setTimeout(() => router.push(`/courses/${courseId}`), 1800);
            }
        } else setMessage(result.error?.message ?? "Tidak dapat menyimpan progres.");
        setBusy(false);
    }
    return (
        <div className="mt-8">
            {message && (
                <p
                    role="status"
                    className="mb-4 rounded-2xl bg-mint px-4 py-3 text-sm font-semibold text-forest-fg"
                >
                    {message}
                </p>
            )}
            <button
                onClick={mark}
                disabled={done || busy}
                className="rounded-full bg-forest px-6 py-3 text-sm font-bold text-white disabled:bg-mint disabled:text-ink-soft"
            >
                {done ? "Modul selesai" : busy ? "Menyimpan..." : "Tandai modul selesai"}
            </button>
        </div>
    );
}
