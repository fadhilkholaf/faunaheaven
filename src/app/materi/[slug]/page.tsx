import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Lightbulb, NotebookPen } from "lucide-react";
import { sharedOpenGraph } from "../../../lib/site";
import { prisma } from "../../../lib/prisma";
import { getCurrentUser } from "../../../lib/server-auth";
import { materiBlocks, materiGroup } from "../../../lib/materi";
import { SiteNav } from "../../../components/site-nav";
import { FaunaIcon } from "../../../components/fauna-icon";
import { ReadingTimer } from "../../../components/reading-timer";

export const dynamic = "force-dynamic";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const materi = await prisma.journal.findUnique({
        where: { slug },
        select: { title: true, excerpt: true, imageUrl: true, createdAt: true, updatedAt: true },
    });
    if (!materi) return { title: "Materi tidak ditemukan" };
    return {
        title: materi.title,
        description: materi.excerpt,
        alternates: { canonical: `/materi/${slug}` },
        openGraph: {
            ...sharedOpenGraph,
            type: "article",
            title: materi.title,
            description: materi.excerpt,
            publishedTime: materi.createdAt.toISOString(),
            modifiedTime: materi.updatedAt.toISOString(),
            images: [{ url: materi.imageUrl, alt: materi.title }],
        },
        twitter: { images: [materi.imageUrl] },
    };
}

export default async function MateriDetail({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const materi = await prisma.journal.findUnique({
        where: { slug },
        include: { _count: { select: { questions: true } } },
    });
    if (!materi) notFound();
    const user = await getCurrentUser();
    const attempt = user
        ? await prisma.quizAttempt.findFirst({
              where: { userId: user.id, journalId: materi.id },
              orderBy: { createdAt: "asc" },
              select: { score: true, total: true },
          })
        : null;
    const group = materiGroup(materi.group);
    return (
        <main className="min-h-screen bg-paper text-ink">
            <SiteNav />
            <article className="mx-auto max-w-3xl px-6 py-10 lg:px-10">
                <Link href="/materi" className="font-bold text-forest-fg">
                    ← Semua materi
                </Link>
                <img
                    src={materi.imageUrl}
                    alt={materi.title}
                    className="mt-10 aspect-[1.8] w-full rounded-[30px] object-cover"
                />
                <p className="mt-10 text-xs font-bold tracking-[0.16em] text-coral uppercase">
                    {group.icon} {group.label} · {materi.readingMin} menit baca
                </p>
                <div className="mt-3 flex items-center gap-4">
                    <FaunaIcon src={materi.iconUrl} className="size-16" />
                    <h1 className="font-serif text-5xl leading-tight text-ink">
                        {materi.title}
                    </h1>
                </div>
                <div className="mt-10 space-y-6 text-lg leading-9 text-ink-soft">
                    {materiBlocks(materi.content).map((block, index) => {
                        if (block.kind === "facts")
                            return (
                                <dl
                                    key={index}
                                    className="grid gap-3 rounded-[24px] border border-line bg-surface p-5 text-sm leading-6 sm:grid-cols-2"
                                >
                                    {[
                                        ["Nama ilmiah", block.facts.scientificName, "italic"],
                                        ["Kelompok", block.facts.group, ""],
                                        ["Daerah asal", block.facts.origin, ""],
                                        ["Status di Indonesia", block.facts.protection, ""],
                                        ["Kategori kelangkaan (IUCN)", block.facts.iucn, ""],
                                    ].map(([label, value, style], row) => (
                                        <div
                                            key={label}
                                            className={row === 4 ? "sm:col-span-2" : ""}
                                        >
                                            <dt className="text-xs font-bold tracking-wider text-ink-muted uppercase">
                                                {label}
                                            </dt>
                                            <dd className={`mt-1 font-semibold text-ink ${style}`}>
                                                {value}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                            );
                        if (block.kind === "funFact")
                            return (
                                <div
                                    key={index}
                                    className="rounded-[24px] bg-mint p-6"
                                >
                                    <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-forest-fg uppercase">
                                        <Lightbulb size={16} /> Fakta unik
                                    </p>
                                    <p className="mt-2 text-ink">{block.text}</p>
                                </div>
                            );
                        if (block.kind === "recap")
                            return (
                                <div
                                    key={index}
                                    className="rounded-[24px] border border-gold-line bg-gold-soft p-6"
                                >
                                    <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-gold-fg uppercase">
                                        <NotebookPen size={16} /> Materi pengingat
                                    </p>
                                    <p className="mt-2 text-base leading-8 text-ink">
                                        {block.text}
                                    </p>
                                </div>
                            );
                        return <p key={index}>{block.text}</p>;
                    })}
                </div>
                {materi._count.questions > 0 && (
                    <section className="mt-12 flex flex-col items-start gap-5 rounded-[28px] bg-forest p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-9">
                        <div>
                            <p className="text-xs font-bold tracking-[0.16em] text-white/70 uppercase">
                                Uji pemahaman
                            </p>
                            <p className="mt-2 font-serif text-3xl">
                                {attempt
                                    ? `Skor kuismu ${attempt.score}/${attempt.total}`
                                    : `Sudah paham? Jawab ${materi._count.questions} soal.`}
                            </p>
                        </div>
                        {attempt ? (
                            <Link
                                href={`/kuis/${materi.slug}`}
                                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-coral px-6 py-3 text-sm font-bold text-on-coral"
                            >
                                <CheckCircle2 size={16} /> Lihat hasil
                            </Link>
                        ) : (
                            <ReadingTimer slug={materi.slug} />
                        )}
                    </section>
                )}
            </article>
        </main>
    );
}
