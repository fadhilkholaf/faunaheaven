import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "../../lib/prisma";
import { getCurrentUser } from "../../lib/server-auth";
import { appDay } from "../../lib/dates";
import { MissionClaim } from "../../components/mission-claim";
import { SiteNav } from "../../components/site-nav";
export const metadata: Metadata = {
    title: "Misi harian",
    description:
        "Selesaikan misi harian dan klaim koin tambahan.",
    alternates: { canonical: "/missions" },
    robots: { index: false, follow: false },
};

export default async function MissionsPage() {
    const user = await getCurrentUser();
    if (!user) redirect("/login");
    const today = appDay();
    const missions = await prisma.dailyMission.findMany({
        where: { active: true },
        include: {
            progress: { where: { userId: user.id, missionDate: today } },
        },
    });
    return (
        <main className="min-h-screen bg-paper text-ink">
            <SiteNav />
            <section className="mx-auto max-w-4xl px-6 py-10 lg:px-10">
                <Link href="/" className="font-bold text-forest-fg">
                    ← FaunaHeaven
                </Link>
                <h1 className="mt-16 font-serif text-5xl text-ink">
                    Misi harian
                </h1>
                <p className="mt-4 text-lg text-ink-muted">
                    Tindakan kecil, kemajuan bermakna.
                </p>
                <div className="mt-10 grid gap-4">
                    {missions.map((mission) => {
                        const progress = Math.min(
                            mission.progress[0]?.progress ?? 0,
                            mission.target,
                        );
                        const claimed = Boolean(mission.progress[0]?.claimedAt);
                        return (
                            <article
                                key={mission.id}
                                className="rounded-[24px] border border-line bg-surface p-6"
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <h2 className="font-bold text-ink">
                                            {mission.title}
                                        </h2>
                                        <p className="mt-2 text-sm text-ink-muted">
                                            {mission.description}
                                        </p>
                                    </div>
                                    <span className="rounded-full bg-gold-soft px-3 py-1 text-xs font-bold text-gold-fg">
                                        +{mission.rewardCoins}
                                    </span>
                                </div>
                                <div className="mt-5 h-2 rounded-full bg-mint">
                                    <div
                                        className="h-full rounded-full bg-forest"
                                        style={{
                                            width: `${Math.min(100, (progress / mission.target) * 100)}%`,
                                        }}
                                    />
                                </div>
                                <div className="mt-4 flex items-center justify-between text-xs font-semibold text-ink-muted">
                                    <span>
                                        {progress}/{mission.target}
                                    </span>
                                    {claimed ? (
                                        <span className="text-forest-fg">
                                            Diklaim
                                        </span>
                                    ) : (
                                        <MissionClaim
                                            missionId={mission.id}
                                            ready={progress >= mission.target}
                                        />
                                    )}
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>
        </main>
    );
}
