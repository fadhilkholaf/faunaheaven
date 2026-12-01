import type { Metadata } from "next";
import { ArrowRight, Heart, PawPrint, Sparkles } from "lucide-react";
import Link from "next/link";
import { MateriCatalog } from "../components/materi-catalog";
import { prisma } from "../lib/prisma";
import { SiteNav } from "../components/site-nav";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
    const materi = await prisma.journal.findMany({
        orderBy: { createdAt: "asc" },
        select: {
            id: true,
            slug: true,
            title: true,
            group: true,
            excerpt: true,
            imageUrl: true,
            readingMin: true,
        },
    });
    return (
        <main className="min-h-screen overflow-x-clip bg-paper text-ink">
            <SiteNav />
            <section
                id="top"
                className="mx-auto grid max-w-7xl items-center gap-12 px-6 pt-10 pb-20 lg:grid-cols-[1fr_.9fr] lg:px-10 lg:pt-20 lg:pb-24"
            >
                <div className="max-w-xl">
                    <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-xs font-bold tracking-[0.14em] text-forest-fg uppercase">
                        <Sparkles size={14} /> Awal yang lebih baik, bersama
                    </div>
                    <h1 className="font-serif text-[clamp(3.7rem,7vw,6.6rem)] leading-[.94] font-medium tracking-[-0.055em] text-ink">
                        Pelajari alam.{" "}
                        <span className="text-coral italic">Cintai alam</span>{" "}
                        lebih dalam.
                    </h1>
                    <p className="mt-8 max-w-lg text-lg leading-8 text-ink-soft">
                        Bangun hubungan yang lebih dekat dengan dunia kehidupan melalui materi singkat tentang satwa dilindungi Indonesia dan kuis berhadiah koin.
                    </p>
                    <div className="mt-9 flex flex-wrap gap-3">
                        <a
                            href="#materi"
                            className="group inline-flex items-center gap-3 rounded-full bg-coral px-6 py-3.5 text-sm font-bold text-on-coral shadow-lg shadow-coral/20"
                        >
                            Mulai belajar{" "}
                            <ArrowRight
                                size={17}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </a>
                        <Link
                            href="/kuis"
                            className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-6 py-3.5 text-sm font-bold text-ink"
                        >
                            Coba kuis
                        </Link>
                    </div>
                    <p className="mt-9 flex items-center gap-2 text-sm text-ink-muted">
                        <Heart
                            size={16}
                            className="text-coral"
                            fill="currentColor"
                        />{" "}
                        Bergabunglah dengan 12.000+ orang yang belajar bersama
                    </p>
                </div>
                <div className="relative mx-auto h-[470px] w-full max-w-[550px] lg:h-[570px]">
                    <div className="absolute inset-x-5 top-3 bottom-0 rotate-3 rounded-[45%_45%_24%_24%] bg-mint" />
                    <div className="absolute inset-x-0 top-0 bottom-5 overflow-hidden rounded-[35%_45%_24%_24%] bg-[#e6cfb5]">
                        <img
                            src="https://upload.wikimedia.org/wikipedia/commons/6/64/Cendrawasih.jpg"
                            alt="Burung cendrawasih"
                            className="h-full w-full object-cover object-top opacity-90 mix-blend-multiply -scale-x-100"
                        />
                    </div>
                    <div className="absolute top-60 -left-10 rounded-2xl bg-surface px-4 py-3 shadow-xl">
                        <p className="text-xs font-bold text-ink">
                            Dunia yang layak dikenal
                        </p>
                        <p className="mt-1 text-[11px] text-ink-muted">
                            Satu pelajaran setiap langkah
                        </p>
                    </div>
                    <div className="absolute right-0 bottom-10 rounded-2xl bg-forest px-5 py-4 text-white shadow-xl">
                        <p className="text-sm font-bold">
                            Belajar. Jelajah. Lindungi.
                        </p>
                        <p className="mt-1 text-xs text-white/80">
                            Rasa ingin tahumu berarti
                        </p>
                    </div>
                </div>
            </section>
            <section
                id="materi"
                className="mx-auto max-w-7xl scroll-mt-24 px-6 pb-20 lg:px-10 lg:pb-28"
            >
                <p className="mb-3 text-xs font-bold tracking-[0.18em] text-forest-fg uppercase">
                    Pelajari kehidupan di sekitar kita
                </p>
                <h2 className="mb-8 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                    Materi satwa dilindungi Indonesia.
                </h2>
                <MateriCatalog items={materi} />
            </section>
            <section className="border-y border-line bg-surface/65 px-6 py-20 lg:px-10">
                <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
                    <div className="rounded-[28px] bg-mint p-7">
                        <PawPrint className="mb-6 text-forest-fg" />
                        <h2 className="text-xl font-bold text-ink">
                            Belajar sesuai ritmemu
                        </h2>
                        <p className="mt-3 leading-7 text-ink-muted">
                            Materi singkat tentang asal, status, dan fakta unik setiap satwa.
                        </p>
                    </div>
                    <div className="rounded-[28px] bg-coral-soft p-7">
                        <Heart className="mb-6 text-coral" />
                        <h2 className="text-xl font-bold text-ink">
                            Ubah pengetahuan menjadi kepedulian
                        </h2>
                        <p className="mt-3 leading-7 text-ink-muted">
                            Setiap pelajaran memberi cara yang lebih jelas untuk menjaga planet ini.
                        </p>
                    </div>
                    <div className="rounded-[28px] bg-gold-soft p-7">
                        <Sparkles className="mb-6 text-gold-fg" />
                        <h2 className="text-xl font-bold text-ink">
                            Dapatkan hadiah sambil belajar
                        </h2>
                        <p className="mt-3 leading-7 text-ink-muted">
                            Kerjakan kuis untuk menambah koin, lalu tarik EcoKuji untuk melengkapi FaunaDex.
                        </p>
                    </div>
                </div>
            </section>
            <footer className="px-6 py-10 lg:px-10">
                <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-ink-muted sm:flex-row">
                    <span className="font-bold text-ink">
                        FaunaHeaven
                    </span>
                    <span>Dibuat dengan kepedulian untuk semua kehidupan.</span>
                    <span>© 2026 FaunaHeaven</span>
                </div>
            </footer>
        </main>
    );
}
