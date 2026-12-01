import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { prisma } from "../../lib/prisma";
import { getCurrentUser } from "../../lib/server-auth";
import { SiteNav } from "../../components/site-nav";
import { FaunaIcon } from "../../components/fauna-icon";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "Kuis",
    description:
        "Uji pengetahuanmu tentang satwa dilindungi Indonesia lewat kuis singkat berhadiah koin.",
    alternates: { canonical: "/kuis" },
};

export default async function KuisPage() {
    const user = await getCurrentUser();
    const [quizzes, attempts] = await Promise.all([
        prisma.journal.findMany({
            orderBy: { createdAt: "asc" },
            select: {
                id: true,
                slug: true,
                title: true,
                excerpt: true,
                imageUrl: true,
                iconUrl: true,
                _count: { select: { questions: true } },
            },
        }),
        user
            ? prisma.quizAttempt.findMany({
                  where: { userId: user.id },
                  orderBy: { createdAt: "asc" },
                  select: { journalId: true, score: true, total: true },
              })
            : [],
    ]);
    // Only the first attempt counts (quizzes can be taken once).
    const results = new Map<string, { score: number; total: number }>();
    for (const attempt of attempts)
        if (!results.has(attempt.journalId))
            results.set(attempt.journalId, attempt);
    return (
        <main className="min-h-screen bg-paper text-ink">
            <SiteNav />
            <section className="px-6 py-10 lg:px-10">
                <Link href="/" className="font-bold text-forest-fg">
                    ← FaunaHeaven
                </Link>
                <p className="mt-20 text-xs font-bold tracking-[0.16em] text-coral uppercase">
                    Kuis FaunaHeaven
                </p>
                <h1 className="mt-3 max-w-2xl font-serif text-5xl text-ink">
                    Seberapa kenal kamu dengan satwa Indonesia?
                </h1>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-muted">
                    Setiap kuis berisi 5 soal dan hanya bisa dikerjakan sekali.
                    Baca materinya terlebih dahulu, lalu kumpulkan koin dari
                    jawaban yang benar.
                </p>
                <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
                    {quizzes.map((quiz) => {
                        const result = results.get(quiz.id);
                        return (
                            <Link
                                key={quiz.id}
                                href={`/kuis/${quiz.slug}`}
                                className="group flex flex-col overflow-hidden rounded-[26px] border border-line bg-surface"
                            >
                                <img
                                    src={quiz.imageUrl}
                                    alt={quiz.title}
                                    className="aspect-[1.4] w-full object-cover transition group-hover:scale-105"
                                />
                                <div className="relative flex flex-1 flex-col p-6">
                                    <FaunaIcon
                                        src={quiz.iconUrl}
                                        className="-mt-13 mb-2 size-14"
                                    />
                                    <p className="text-xs font-bold tracking-wider text-forest-fg uppercase">
                                        {quiz._count.questions} soal
                                    </p>
                                    <h2 className="mt-2 text-xl font-bold text-ink">
                                        {quiz.title}
                                    </h2>
                                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-ink-muted">
                                        {quiz.excerpt}
                                    </p>
                                    <p className="mt-auto pt-5 text-sm font-bold">
                                        {result ? (
                                            <span className="inline-flex items-center gap-1.5 text-forest-fg">
                                                <CheckCircle2 size={16} />
                                                Skor {result.score}/{result.total}
                                            </span>
                                        ) : (
                                            <span className="text-coral">
                                                Kerjakan kuis →
                                            </span>
                                        )}
                                    </p>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </section>
        </main>
    );
}
