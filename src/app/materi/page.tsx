import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "../../lib/prisma";
import { SiteNav } from "../../components/site-nav";
import { MateriCatalog } from "../../components/materi-catalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "Materi",
    description:
        "Materi singkat tentang satwa dilindungi Indonesia: asal, status IUCN, ancaman, dan fakta uniknya.",
    alternates: { canonical: "/materi" },
};

export default async function MateriPage() {
    const items = await prisma.journal.findMany({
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
        <main className="min-h-screen bg-paper text-ink">
            <SiteNav />
            <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
                <Link href="/" className="font-bold text-forest-fg">
                    ← FaunaHeaven
                </Link>
                <p className="mt-20 text-xs font-bold tracking-[0.16em] text-coral uppercase">
                    Materi FaunaHeaven
                </p>
                <h1 className="mt-3 max-w-2xl font-serif text-5xl text-ink">
                    Kenali satwa dilindungi Indonesia.
                </h1>
                <p className="mt-5 mb-10 max-w-2xl text-lg leading-8 text-ink-muted">
                    Baca materinya, lalu uji pemahamanmu lewat kuis singkat
                    berhadiah koin.
                </p>
                <MateriCatalog items={items} />
            </section>
        </main>
    );
}
