import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "../../lib/prisma";
import { getCurrentUser } from "../../lib/server-auth";
import { ConvertDuplicate } from "../../components/convert-duplicate";
import { SiteNav } from "../../components/site-nav";
import { FaunaDetailDialog } from "../../components/fauna-detail-dialog";
import { RarityBadge } from "../../components/rarity-badge";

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
                <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
                    {entries.map((entry) => {
                        const quantity = entry.collections[0]?.quantity ?? 0;
                        return (
                            <article
                                key={entry.id}
                                className={`overflow-hidden rounded-[24px] border border-line bg-surface ${!quantity ? "opacity-55 grayscale" : ""}`}
                            >
                                <img
                                    src={entry.imageUrl}
                                    alt={entry.name}
                                    className="aspect-square w-full object-cover"
                                />
                                <div className="p-4">
                                    <div className="flex items-center justify-between gap-2">
                                        <h2 className="font-bold text-ink">
                                            {entry.name}
                                        </h2>
                                        <RarityBadge rarity={entry.rarity} />
                                    </div>
                                    <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-ink-muted" title={entry.description}>
                                        {entry.description}
                                    </p>
                                    <p className="mt-2 text-[11px] font-semibold text-ink-muted">
                                        {entry.habitat} · {entry.scientificName}
                                    </p>
                                    <p className="mt-2 text-xs font-bold text-forest-fg">
                                        {quantity
                                            ? `x${quantity} terkumpul`
                                            : "Terkunci"}
                                    </p>
                                    {quantity > 1 && (
                                        <ConvertDuplicate
                                            faunaEntryId={entry.id}
                                        />
                                    )}
                                    <FaunaDetailDialog
                                        entry={entry}
                                        quantity={quantity}
                                        materiHref={
                                            materiSlugs.has(entry.slug)
                                                ? `/materi/${entry.slug}`
                                                : undefined
                                        }
                                    />
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>
        </main>
    );
}
