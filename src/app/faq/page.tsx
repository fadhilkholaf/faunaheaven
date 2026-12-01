import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "../../lib/prisma";
import { FAQList } from "../../components/faq-list";
import { SiteNav } from "../../components/site-nav";
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
    title: "FAQ",
    description:
        "Jawaban atas pertanyaan umum tentang FaunaHeaven, koin, EcoKuji, dan arti status konservasi IUCN.",
    alternates: { canonical: "/faq" },
};

export default async function FAQPage() {
    const items = await prisma.fAQ.findMany({
        orderBy: [{ category: "asc" }, { position: "asc" }],
    });
    return (
        <main className="min-h-screen bg-paper text-ink">
            <SiteNav />
            <section className="mx-auto max-w-3xl px-6 py-10 lg:px-10">
                <Link href="/" className="font-bold text-forest-fg">
                    ← FaunaHeaven
                </Link>
                <h1 className="mt-20 font-serif text-5xl text-ink">
                    Semua pertanyaan, terjawab.
                </h1>
                <p className="mt-4 mb-10 text-lg text-ink-muted">
                    Semua yang perlu kamu ketahui ada di sini.
                </p>
                <FAQList items={items} />
            </section>
        </main>
    );
}
