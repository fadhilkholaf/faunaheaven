import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "../../lib/prisma";
import { getCurrentUser } from "../../lib/server-auth";
import { SiteNav } from "../../components/site-nav";
import { FaunaDexGrid } from "../../components/faunadex-grid";

export const metadata: Metadata = {
    title: "FaunaDex",
    description:
        "Koleksi kartu satwa yang sudah kamu temukan di FaunaHeaven.",
    alternates: { canonical: "/faunadex" },
    robots: { index: false, follow: false },
};

export default async function FaunaDexPage() {
    const user = await getCurrentUser();
    if (!user) redirect("/login");
    const [entries, wallet, materi] = await Promise.all([
        prisma.faunaEntry.findMany({
            orderBy: { createdAt: "asc" },
            include: { collections: { where: { userId: user.id } } },
        }),
        prisma.wallet.findUnique({ where: { userId: user.id } }),
        prisma.journal.findMany({ select: { slug: true } }),
    ]);
    // Cards share their slug with the animal's materi page.
    const materiSlugs = new Set(materi.map((item) => item.slug));
    const unlocked = entries.filter(
        (entry) => entry.collections[0]?.quantity,
    ).length;
    return (
        <main className="min-h-screen bg-paper text-ink">
            <SiteNav />
            <section className="px-6 py-10 lg:px-10">
                <Link href="/" className="font-bold text-forest-fg">
                    ← FaunaHeaven
                </Link>
                <div className="mt-16 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="text-xs font-bold tracking-wider text-coral uppercase">
                            Koleksi kehidupanmu
                        </p>
                        <h1 className="mt-2 font-serif text-5xl text-ink">
                            FaunaDex
                        </h1>
                    </div>
                    <div className="text-right">
                        <p className="text-sm font-bold text-forest-fg">
                            {unlocked}/{entries.length} ditemukan
                        </p>
                        <p className="mt-1 text-xs font-semibold text-gold-fg">
                            {wallet?.coins ?? 0} koin tersedia
                        </p>
                    </div>
                </div>
                <FaunaDexGrid
                    cards={entries.map((entry) => ({
                        id: entry.id,
                        slug: entry.slug,
                        name: entry.name,
                        scientificName: entry.scientificName,
                        description: entry.description,
                        imageUrl: entry.imageUrl,
                        habitat: entry.habitat,
                        rarity: entry.rarity,
                        quantity: entry.collections[0]?.quantity ?? 0,
                        // Seeded cards use the materi slug as their id, which
                        // stays put even if an admin renames the card's slug.
                        materiHref: [entry.slug, entry.id]
                            .filter((key) => materiSlugs.has(key))
                            .map((key) => `/materi/${key}`)[0],
                    }))}
                />
            </section>
        </main>
    );
}
