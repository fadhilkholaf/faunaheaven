import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "../../lib/prisma";
import { SiteNav } from "../../components/site-nav";
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
    title: "Jurnal",
    description:
        "Catatan lapangan tentang satwa liar dan konservasi Indonesia, lengkap dengan kuis berhadiah koin.",
    alternates: { canonical: "/journal" },
};

export default async function JournalPage() {
    const categoryLabels: Record<string, string> = {
        wildlife: "Satwa liar",
        conservation: "Konservasi",
        climate: "Iklim",
        community: "Komunitas",
    };
    const journals = await prisma.journal.findMany({
        orderBy: { createdAt: "desc" },
    });
    return (
        <main className="min-h-screen bg-paper text-ink">
            <SiteNav />
            <section className="mx-auto max-w-6xl px-6 py-10 lg:px-10">
                <Link href="/" className="font-bold text-forest-fg">
                    ← FaunaHeaven
                </Link>
                <p className="mt-20 text-xs font-bold tracking-[0.16em] text-coral uppercase">
                    Jurnal FaunaHeaven
                </p>
                <h1 className="mt-3 max-w-2xl font-serif text-5xl text-ink">
                    Catatan lapangan untuk dunia yang lebih ingin tahu.
                </h1>
                <div className="mt-12 grid gap-6 md:grid-cols-3">
                    {journals.map((journal) => (
                        <Link
                            key={journal.id}
                            href={`/journal/${journal.slug}`}
                            className="group overflow-hidden rounded-[26px] border border-line bg-surface"
                        >
                            <img
                                src={journal.imageUrl}
                                alt={journal.title}
                                className="aspect-[1.4] w-full object-cover transition group-hover:scale-105"
                            />
                            <div className="p-6">
                                <p className="text-xs font-bold tracking-wider text-forest-fg uppercase">
                                    {categoryLabels[journal.category.toLowerCase()] ?? journal.category}
                                </p>
                                <h2 className="mt-2 text-xl font-bold text-ink">
                                    {journal.title}
                                </h2>
                                <p className="mt-3 text-sm leading-6 text-ink-muted">
                                    {journal.excerpt}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    );
}
