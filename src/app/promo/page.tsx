import type { Metadata } from "next";
import Link from "next/link";
import { Gift } from "lucide-react";
import { SiteNav } from "../../components/site-nav";
import { PromoForm } from "../../components/promo-form";
import { getCurrentUser } from "../../lib/server-auth";

export const metadata: Metadata = {
    title: "Kode promo",
    description:
        "Tukar kode promo untuk mendapatkan koin FaunaHeaven.",
    alternates: { canonical: "/promo" },
    robots: { index: false, follow: false },
};

export default async function PromoPage() {
    const user = await getCurrentUser();
    if (!user) return <main className="flex min-h-screen items-center justify-center bg-paper px-6"><section className="rounded-[28px] border border-line bg-surface p-8 text-center"><h1 className="font-serif text-3xl text-ink">Masuk untuk menukar kode</h1><Link href="/login" className="mt-6 inline-flex rounded-full bg-forest px-5 py-3 text-sm font-bold text-white">Masuk</Link></section></main>;
    return <main className="min-h-screen bg-paper text-ink"><SiteNav /><section className="mx-auto max-w-3xl px-6 py-10 lg:px-10"><Link href="/" className="font-bold text-forest-fg">← FaunaHeaven</Link><div className="mt-16 rounded-[30px] border border-line bg-surface p-8 shadow-sm sm:p-12"><div className="flex size-14 items-center justify-center rounded-2xl bg-gold-soft text-gold-fg"><Gift size={28} /></div><p className="mt-8 text-xs font-bold uppercase tracking-wider text-coral">Hadiah komunitas</p><h1 className="mt-2 font-serif text-5xl text-ink">Tukar kode promo</h1><p className="mt-5 max-w-xl text-lg leading-8 text-ink-muted">Masukkan kode yang kamu miliki untuk mendapatkan koin ke dompet FaunaHeaven-mu.</p><div className="mt-8"><PromoForm /></div><p className="mt-6 text-xs text-ink-muted">Setiap kode hanya dapat digunakan sesuai aturan dan masa berlaku yang ditentukan.</p></div></section></main>;
}
