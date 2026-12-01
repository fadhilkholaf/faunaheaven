"use client";

import Link from "next/link";
import { useState } from "react";
import { Coins, Menu, PawPrint, ShieldCheck, X } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { SignOutButton } from "./session-nav";

type MainNavProps = {
    userName?: string | null;
    coins?: number | null;
    isAdmin?: boolean;
};

const links = [
    ["/#catalog", "Kursus"],
    ["/journal", "Jurnal"],
    ["/ecokuji", "EcoKuji"],
    ["/faunadex", "FaunaDex"],
    ["/leaderboard", "Peringkat"],
    ["/promo", "Kode promo"],
    ["/missions", "Misi"],
    ["/faq", "FAQ"],
] as const;

/** Rendered via <SiteNav />, which supplies the signed-in user's data. */
export function MainNav({ userName, coins, isAdmin }: MainNavProps) {
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);
    const account = (mobile: boolean) =>
        userName ? (
            <>
                {isAdmin && (
                    <Link
                        href="/admin"
                        onClick={close}
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-bold text-coral hover:bg-coral-soft"
                    >
                        <ShieldCheck size={14} /> Admin
                    </Link>
                )}
                <Link
                    href="/profile"
                    onClick={close}
                    aria-label={`${coins ?? 0} koin`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-gold-line bg-gold-soft px-3 py-2 text-xs font-bold text-gold-fg"
                >
                    <Coins size={14} />
                    {coins ?? 0}
                </Link>
                <Link
                    href="/profile"
                    onClick={close}
                    className={
                        mobile
                            ? "text-sm font-bold text-forest-fg"
                            : "max-w-28 truncate rounded-full px-3 py-2 text-sm font-bold text-forest-fg hover:bg-mint"
                    }
                >
                    {userName}
                </Link>
                <SignOutButton />
            </>
        ) : (
            <Link
                href="/login"
                onClick={close}
                className="rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white"
            >
                Masuk
            </Link>
        );
    return (
        <header className="sticky top-0 z-40 border-b border-line bg-paper/90 shadow-[0_4px_20px_rgba(31,66,48,.04)] backdrop-blur-xl">
            <nav
                className="mx-auto flex max-w-7xl items-center gap-5 px-5 py-3.5 lg:px-8"
                aria-label="Navigasi utama"
            >
                <Link
                    href="/"
                    className="flex shrink-0 items-center gap-2 text-lg font-bold tracking-tight text-ink"
                >
                    <span className="flex size-9 items-center justify-center rounded-xl bg-forest text-white">
                        <PawPrint size={19} />
                    </span>
                    Fauna<span className="text-coral">Heaven</span>
                </Link>
                <div className="hidden min-w-0 flex-1 items-center justify-center gap-1 text-sm font-semibold text-ink-soft xl:flex">
                    {links.map(([href, label]) => (
                        <Link
                            key={href}
                            href={href}
                            className="rounded-full px-3 py-2 transition hover:bg-mint hover:text-forest-fg"
                        >
                            {label}
                        </Link>
                    ))}
                </div>
                <div className="ml-auto hidden shrink-0 items-center gap-2 xl:flex">
                    <ThemeToggle />
                    {account(false)}
                </div>
                <button
                    type="button"
                    aria-label={
                        open ? "Tutup menu navigasi" : "Buka menu navigasi"
                    }
                    aria-expanded={open}
                    onClick={() => setOpen(!open)}
                    className="ml-auto rounded-xl border border-line-strong p-2 text-ink xl:hidden"
                >
                    {open ? <X size={22} /> : <Menu size={22} />}
                </button>
            </nav>
            {open && (
                <div className="border-t border-line bg-paper px-6 pt-3 pb-5 xl:hidden">
                    <div className="grid gap-1">
                        {links.map(([href, label]) => (
                            <Link
                                key={href}
                                href={href}
                                onClick={close}
                                className="rounded-xl px-3 py-3 text-sm font-semibold text-ink-soft hover:bg-mint"
                            >
                                {label}
                            </Link>
                        ))}
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-line pt-4">
                        <ThemeToggle />
                        {account(true)}
                    </div>
                </div>
            )}
        </header>
    );
}
