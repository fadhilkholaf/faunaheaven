import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { sharedOpenGraph } from "../../../lib/site";
import { prisma } from "../../../lib/prisma";
import { QuizCard } from "../../../components/quiz-card";
import { getCurrentUser } from "../../../lib/server-auth";
import { SiteNav } from "../../../components/site-nav";
import { FaunaIcon } from "../../../components/fauna-icon";
import { ReadingGate } from "../../../components/reading-timer";

export const dynamic = "force-dynamic";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const quiz = await prisma.journal.findUnique({
        where: { slug },
        select: { title: true, excerpt: true, imageUrl: true },
    });
    if (!quiz) return { title: "Kuis tidak ditemukan" };
    const title = `Kuis ${quiz.title}`;
    return {
        title,
        description: quiz.excerpt,
        alternates: { canonical: `/kuis/${slug}` },
        openGraph: {
            ...sharedOpenGraph,
            title,
            description: quiz.excerpt,
            images: [{ url: quiz.imageUrl, alt: quiz.title }],
        },
        twitter: { images: [quiz.imageUrl] },
    };
}

export default async function KuisDetail({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const quiz = await prisma.journal.findUnique({
        where: { slug },
        include: { questions: { orderBy: { position: "asc" } } },
    });
    if (!quiz) notFound();
    const questions = quiz.questions.map((question) => ({
        id: question.id,
        question: question.question,
        options: question.options as string[],
    }));
    const user = await getCurrentUser();
    const attempt = user
        ? await prisma.quizAttempt.findFirst({
              where: { userId: user.id, journalId: quiz.id },
              orderBy: { createdAt: "asc" },
          })
        : null;
    return (
        <main className="bg-paper text-ink min-h-screen">
            <SiteNav />
            <article className="mx-auto max-w-3xl px-6 py-10 lg:px-10">
                <Link href="/kuis" className="text-forest-fg font-bold">
                    ← Semua kuis
                </Link>
                <img
                    src={quiz.imageUrl}
                    alt={quiz.title}
                    className="mt-10 aspect-[2.2] w-full rounded-[30px] object-cover"
                />
                <p className="text-coral mt-10 text-xs font-bold tracking-[0.16em] uppercase">
                    Kuis · {questions.length} soal
                </p>
                <div className="mt-3 flex items-center gap-4">
                    <FaunaIcon src={quiz.iconUrl} className="size-16" />
                    <h1 className="font-serif text-5xl leading-tight text-ink">
                        {quiz.title}
                    </h1>
                </div>
                <p className="text-ink-muted mt-6 text-xl leading-8">
                    {quiz.excerpt}
                </p>
                {!attempt && (
                    <Link
                        href={`/materi/${quiz.slug}`}
                        className="border-line bg-surface text-ink-soft hover:border-line-strong mt-8 flex items-center gap-3 rounded-2xl border px-5 py-4 text-sm transition"
                    >
                        <BookOpen
                            size={18}
                            className="text-forest-fg shrink-0"
                        />
                        <span>
                            Belum membaca materinya?{" "}
                            <span className="text-forest-fg font-bold">
                                Baca materi {quiz.title} dulu →
                            </span>
                        </span>
                    </Link>
                )}
                {user ? (
                    <ReadingGate slug={quiz.slug} skip={Boolean(attempt)}>
                        <QuizCard
                            journalId={quiz.id}
                            questions={questions}
                            initialAttempt={
                                attempt
                                    ? {
                                          score: attempt.score,
                                          total: attempt.total,
                                          rewardCoins: attempt.rewardCoins,
                                          answers: attempt.answers as Record<
                                              string,
                                              number
                                          >,
                                          completedAt:
                                              attempt.createdAt.toISOString(),
                                      }
                                    : undefined
                            }
                        />
                    </ReadingGate>
                ) : (
                    <section className="bg-mint mt-12 rounded-[28px] p-7 text-center sm:p-9">
                        <p className="text-ink font-serif text-2xl">
                            Masuk untuk mengerjakan kuis ini dan mendapatkan
                            koin.
                        </p>
                        <Link
                            href="/login"
                            className="bg-forest mt-6 inline-flex rounded-full px-6 py-3 text-sm font-bold text-white"
                        >
                            Masuk
                        </Link>
                    </section>
                )}
            </article>
        </main>
    );
}
