import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "../../lib/prisma";
import { getCurrentUser } from "../../lib/server-auth";
import { GachaControls } from "../../components/gacha-controls";
import { SiteNav } from "../../components/site-nav";
import { GachaChanceDialog } from "../../components/gacha-chance-dialog";
import { RarityBadge } from "../../components/rarity-badge";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "EcoKuji",
    description:
        "Tarik tiket EcoKuji dari box satwa Indonesia dan kumpulkan kartu untuk FaunaDex-mu.",
    alternates: { canonical: "/ecokuji" },
};

const boxIcons: Record<string, string> = {
    "kuji-mamalia": "🐅",
    "kuji-aves": "🦅",
    "kuji-reptilia": "🦎",
    "kuji-pisces": "🦈",
    "kuji-amphibia": "🐸",
    "kuji-invertebrata": "🦋",
};

export default async function EcoKujiPage({
    searchParams,
}: {
    searchParams: Promise<{ box?: string }>;
}) {
    const user = await getCurrentUser();
    if (!user) redirect("/login");
    const { box } = await searchParams;
    const banners = await prisma.gachaBanner.findMany({
        where: { active: true },
        orderBy: { createdAt: "asc" },
        include: { prizes: { include: { faunaEntry: true } } },
    });
    const boxes = banners.map((banner) => {
        const tickets = banner.prizes.filter((prize) => !prize.isLastOne);
        return {
            ...banner,
            icon: boxIcons[banner.slug] ?? "🐾",
            left: tickets.reduce((sum, prize) => sum + prize.stock, 0),
            total: tickets.reduce((sum, prize) => sum + prize.initialStock, 0),
            lastOne: banner.prizes.find((prize) => prize.isLastOne),
        };
    });
    const active = boxes.find((item) => item.slug === box) ?? boxes[0];
    return (
        <main className="min-h-screen bg-paper text-ink">
            <SiteNav />
            <section className="mx-auto max-w-6xl px-6 py-10 lg:px-10">
                <Link href="/" className="font-bold text-forest-fg">
                    ← FaunaHeaven
                </Link>
                <div className="mt-16">
                    <p className="text-xs font-bold tracking-wider text-coral uppercase">
                        Kumpulkan sedikit keajaiban
                    </p>
                    <h1 className="mt-2 font-serif text-5xl text-ink">
                        EcoKuji
                    </h1>
                    <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-muted">
                        Pilih box satwa, lalu tarik tiketnya. Setiap box berisi{" "}
                        {active?.total ?? 40} tiket. Siapa pun yang menarik tiket
                        terakhir mendapat hadiah <strong>Last One</strong>.
                    </p>
                </div>
                {active ? (
                    <div className="mt-10 grid gap-6 lg:grid-cols-[230px_1fr] lg:items-start">
                        <nav
                            aria-label="Box EcoKuji"
                            className="flex gap-2 overflow-x-auto rounded-[24px] border border-line bg-surface p-2 lg:sticky lg:top-24 lg:flex-col lg:p-3"
                        >
                            {boxes.map((item) => {
                                const selected = item.id === active.id;
                                return (
                                    <Link
                                        key={item.id}
                                        href={`/ecokuji?box=${item.slug}`}
                                        scroll={false}
                                        aria-current={selected ? "page" : undefined}
                                        className={`flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition ${selected ? "bg-forest text-white" : "text-ink-soft hover:bg-mint hover:text-forest-fg"}`}
                                    >
                                        <span className="text-xl" aria-hidden>
                                            {item.icon}
                                        </span>
                                        <span className="flex-1">{item.title}</span>
                                        <span
                                            className={`hidden text-[11px] font-semibold lg:inline ${selected ? "text-white/80" : "text-ink-muted"}`}
                                        >
                                            {item.left}/{item.total}
                                        </span>
                                    </Link>
                                );
                            })}
                        </nav>
                        <article className="overflow-hidden rounded-[28px] border border-line bg-surface">
                            <div className="relative aspect-[16/9] bg-mint">
                                <img
                                    src={active.imageUrl}
                                    alt={`Banner ${active.title}`}
                                    className="h-full w-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                                <div className="absolute top-4 left-4">
                                    <GachaChanceDialog
                                        title={active.title}
                                        prizes={active.prizes}
                                    />
                                </div>
                                <span className="absolute top-4 right-4 rounded-full bg-black/60 px-3 py-1.5 text-xs font-bold text-white backdrop-blur">
                                    Sisa {active.left}/{active.total} tiket
                                </span>
                                <div className="absolute right-5 bottom-5 left-5 text-white">
                                    <p className="text-xs font-bold tracking-wider text-white/80 uppercase">
                                        Box {active.category}
                                    </p>
                                    <h2 className="mt-1 font-serif text-4xl sm:text-5xl">
                                        <span aria-hidden>{active.icon} </span>
                                        {active.title}
                                    </h2>
                                    <p className="mt-2 max-w-xl text-sm text-white/85">
                                        {active.description}
                                    </p>
                                </div>
                            </div>
                            <div
                                className="h-2 bg-mint"
                                role="progressbar"
                                aria-label="Sisa tiket"
                                aria-valuemin={0}
                                aria-valuemax={active.total}
                                aria-valuenow={active.left}
                            >
                                <div
                                    className="h-full bg-forest transition-all"
                                    style={{
                                        width: `${active.total ? (active.left / active.total) * 100 : 0}%`,
                                    }}
                                />
                            </div>
                            <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
                                {active.lastOne ? (
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={active.lastOne.faunaEntry.imageUrl}
                                            alt=""
                                            className="size-12 rounded-xl object-cover"
                                        />
                                        <div>
                                            <p className="text-xs font-bold tracking-wider text-gold-fg uppercase">
                                                Hadiah tiket terakhir
                                            </p>
                                            <p className="flex items-center gap-2 font-bold text-ink">
                                                {active.lastOne.faunaEntry.name}
                                                <RarityBadge rarity="MUR" />
                                            </p>
                                        </div>
                                    </div>
                                ) : (
                                    <span />
                                )}
                                <GachaControls
                                    key={active.id}
                                    bannerId={active.id}
                                    spinCost={active.spinCost}
                                    tenSpinCost={active.tenSpinCost}
                                />
                            </div>
                        </article>
                    </div>
                ) : (
                    <p className="mt-10 rounded-[24px] border border-dashed border-line-strong bg-surface p-10 text-center text-ink-muted">
                        Belum ada box EcoKuji yang aktif.
                    </p>
                )}
            </section>
        </main>
    );
}
