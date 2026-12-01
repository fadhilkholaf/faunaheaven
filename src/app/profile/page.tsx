import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "../../lib/prisma";
import { getCurrentUser } from "../../lib/server-auth";
import { ProfileForm } from "../../components/profile-form";
import { DailyReward } from "../../components/daily-reward";
import { CoinTransactionType } from "../../../generated/prisma/enums";
import { dailyRewardReference } from "../../lib/gamification";
import { SiteNav } from "../../components/site-nav";
import { FaunaIcon } from "../../components/fauna-icon";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "Profil",
    description:
        "Profil, saldo koin, dan riwayat kuismu di FaunaHeaven.",
    alternates: { canonical: "/profile" },
    robots: { index: false, follow: false },
};

export default async function ProfilePage() {
    const user = await getCurrentUser();
    if (!user) redirect("/login");
    const dailyRewardRef = dailyRewardReference();
    const [profile, wallet, attempts, dailyReward] = await Promise.all([
        prisma.userProfile.findUnique({ where: { userId: user.id } }),
        prisma.wallet.findUnique({ where: { userId: user.id } }),
        prisma.quizAttempt.findMany({
            where: { userId: user.id },
            orderBy: { createdAt: "desc" },
            select: {
                id: true,
                journalId: true,
                score: true,
                total: true,
                journal: { select: { slug: true, title: true, iconUrl: true } },
            },
        }),
        prisma.coinTransaction.findUnique({
            where: {
                userId_type_referenceId: {
                    userId: user.id,
                    type: CoinTransactionType.DAILY_REWARD,
                    referenceId: dailyRewardRef,
                },
            },
            select: { id: true },
        }),
    ]);
    // Only the first attempt per kuis counts; list each kuis once.
    const quizzes = [
        ...new Map(
            [...attempts].reverse().map((attempt) => [attempt.journalId, attempt]),
        ).values(),
    ].reverse();
    return (
        <main className="min-h-screen bg-paper text-ink">
            <SiteNav />
            <section className="mx-auto max-w-5xl px-6 py-10 lg:px-10">
                <Link href="/" className="font-bold text-forest-fg">
                    ← FaunaHeaven
                </Link>
                <div className="mt-16 rounded-[30px] bg-forest p-8 text-white sm:p-12">
                    <p className="text-sm text-white/75">
                        Profil FaunaHeaven-mu
                    </p>
                    <h1 className="mt-2 font-serif text-5xl">
                        {profile?.displayName ?? user.name}
                    </h1>
                    <p className="mt-4 max-w-xl text-white/85">
                        {profile?.bio ||
                            "Terus belajar, terus memperhatikan, terus memberi ruang."}
                    </p>
                    <div className="mt-8 flex gap-10">
                        <div>
                            <strong className="block text-3xl">
                                {wallet?.coins ?? 0}
                            </strong>
                            <span className="text-sm text-white/75">
                                koin
                            </span>
                        </div>
                        <div>
                            <strong className="block text-3xl">
                                {quizzes.length}
                            </strong>
                            <span className="text-sm text-white/75">
                                kuis selesai
                            </span>
                        </div>
                    </div>
                </div>
                <DailyReward claimed={Boolean(dailyReward)} />
                <h2 className="mt-12 font-serif text-3xl text-ink">
                    Kuis yang sudah kamu kerjakan
                </h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {quizzes.length ? (
                        quizzes.map((attempt) => (
                            <Link
                                key={attempt.id}
                                href={`/kuis/${attempt.journal.slug}`}
                                className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 font-bold text-ink hover:border-line-strong"
                            >
                                <FaunaIcon src={attempt.journal.iconUrl} className="size-12" />
                                <span>
                                    {attempt.journal.title}
                                    <span className="mt-1 block text-sm font-normal text-ink-muted">
                                        Skor {attempt.score}/{attempt.total}
                                    </span>
                                </span>
                            </Link>
                        ))
                    ) : (
                        <p className="text-ink-muted">
                            Kamu belum mengerjakan kuis apa pun.{" "}
                            <Link
                                href="/materi"
                                className="font-bold text-forest-fg"
                            >
                                Mulai dari materi.
                            </Link>
                        </p>
                    )}
                </div>
                <ProfileForm
                    displayName={profile?.displayName ?? user.name}
                    bio={profile?.bio ?? ""}
                />
            </section>
        </main>
    );
}
