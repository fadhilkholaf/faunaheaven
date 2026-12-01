"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Clock3 } from "lucide-react";
import {
    READING_SECONDS,
    hasRead,
    markRead,
    subscribeReading,
} from "../lib/reading";

/**
 * "Kerjakan kuis" button on a materi page. Locked for READING_SECONDS while
 * the page is visible; once unlocked the materi is remembered as read.
 */
export function ReadingTimer({ slug }: { slug: string }) {
    const alreadyRead = useSyncExternalStore(
        subscribeReading,
        () => hasRead(slug),
        () => false,
    );
    const [left, setLeft] = useState(READING_SECONDS);
    useEffect(() => {
        if (alreadyRead) return;
        const timer = window.setInterval(() => {
            // Only count time the reader can actually see the page.
            if (document.visibilityState !== "visible") return;
            setLeft((value) => Math.max(0, value - 1));
        }, 1000);
        return () => window.clearInterval(timer);
    }, [alreadyRead]);
    useEffect(() => {
        if (left === 0 && !alreadyRead) markRead(slug);
    }, [left, alreadyRead, slug]);

    if (alreadyRead || left === 0)
        return (
            <Link
                href={`/kuis/${slug}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-coral px-6 py-3 text-sm font-bold text-on-coral"
            >
                Kerjakan kuis →
            </Link>
        );
    return (
        <button
            type="button"
            disabled
            aria-live="polite"
            className="inline-flex shrink-0 cursor-not-allowed items-center gap-2 rounded-full bg-white/15 px-6 py-3 text-sm font-bold text-white"
        >
            <Clock3 size={16} /> Baca dulu… {left} detik
        </button>
    );
}

/**
 * Shows the kuis only after its materi was read (or when `skip` is set, e.g.
 * the kuis was already answered). Otherwise points the reader to the materi.
 */
export function ReadingGate({
    slug,
    skip,
    children,
}: {
    slug: string;
    skip: boolean;
    children: React.ReactNode;
}) {
    // null while rendering on the server, so nothing flashes before we know.
    const read = useSyncExternalStore(
        subscribeReading,
        () => hasRead(slug),
        () => null,
    );
    if (skip || read) return children;
    if (read === null) return <div className="mt-12 min-h-40" />;
    return (
        <section className="mt-12 rounded-[28px] bg-mint p-7 text-center sm:p-9">
            <p className="text-xs font-bold tracking-[0.16em] text-forest-fg uppercase">
                Baca materinya dulu
            </p>
            <p className="mt-3 font-serif text-2xl text-ink">
                Kuis terbuka setelah kamu membaca materinya minimal{" "}
                {READING_SECONDS} detik.
            </p>
            <Link
                href={`/materi/${slug}`}
                className="mt-6 inline-flex rounded-full bg-forest px-6 py-3 text-sm font-bold text-white"
            >
                Baca materi
            </Link>
        </section>
    );
}
