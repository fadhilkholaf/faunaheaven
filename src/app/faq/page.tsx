import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { prisma } from "../../lib/prisma";
import { whatsappUrl } from "../../lib/site";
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
    const whatsapp = whatsappUrl();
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
                {whatsapp && (
                    <div className="mt-10 flex flex-col items-start gap-5 rounded-[28px] bg-mint p-7 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-xs font-bold tracking-wider text-forest-fg uppercase">
                                Contact person
                            </p>
                            <p className="mt-2 font-serif text-2xl text-ink">
                                Masih ada pertanyaan?
                            </p>
                            <p className="mt-1 text-sm text-ink-muted">
                                Ngobrol langsung dengan tim FaunaHeaven.
                            </p>
                        </div>
                        <a
                            href={whatsapp}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-bold text-white"
                        >
                            <MessageCircle size={17} /> Hubungi via WhatsApp
                        </a>
                    </div>
                )}
            </section>
        </main>
    );
}
