import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "../../lib/prisma";
import { getAdminResource } from "../../lib/admin/resources";

const actionLabels: Record<string, string> = {
    CREATE: "menambahkan",
    UPDATE: "mengubah",
    DELETE: "menghapus",
};

// The layout's title template only applies to child segments, not this page.
export const metadata: Metadata = {
    title: { absolute: "Ringkasan · Admin FaunaHeaven" },
};

export default async function AdminPage() {
    const [users, courses, journals, banners, fauna, missions, promos, faqs, logs] =
        await Promise.all([
            prisma.user.count(),
            prisma.course.count(),
            prisma.journal.count(),
            prisma.gachaBanner.count({ where: { active: true } }),
            prisma.faunaEntry.count(),
            prisma.dailyMission.count({ where: { active: true } }),
            prisma.promoCode.count({ where: { active: true } }),
            prisma.fAQ.count(),
            prisma.adminAuditLog.findMany({
                take: 8,
                orderBy: { createdAt: "desc" },
                include: { user: { select: { name: true } } },
            }),
        ]);
    const stats = [
        ["users", "Pengguna", users],
        ["courses", "Kursus", courses],
        ["journal", "Artikel jurnal", journals],
        ["ecokuji", "Banner aktif", banners],
        ["faunadex", "Entri FaunaDex", fauna],
        ["missions", "Misi aktif", missions],
        ["promos", "Promo aktif", promos],
        ["faqs", "FAQ", faqs],
    ] as const;
    return (
        <section>
            <p className="text-xs font-bold tracking-wider text-coral uppercase">
                Ruang kerja admin
            </p>
            <h1 className="mt-2 font-serif text-4xl text-ink sm:text-5xl">
                Pusat kendali FaunaHeaven
            </h1>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map(([slug, label, count]) => (
                    <Link
                        key={slug}
                        href={`/admin/${slug}`}
                        className="rounded-2xl border border-line bg-surface p-5 hover:border-line-strong"
                    >
                        <span className="block text-3xl font-bold text-ink">
                            {count.toLocaleString("id-ID")}
                        </span>
                        <span className="mt-1 block text-sm text-ink-muted">
                            {label} →
                        </span>
                    </Link>
                ))}
            </div>
            <h2 className="mt-12 font-serif text-2xl text-ink">
                Aktivitas admin terbaru
            </h2>
            <div className="mt-4 rounded-2xl border border-line bg-surface">
                {logs.length ? (
                    <ul>
                        {logs.map((log) => (
                            <li
                                key={log.id}
                                className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line px-5 py-3 text-sm last:border-0"
                            >
                                <span className="text-ink">
                                    <strong>{log.user.name}</strong>{" "}
                                    {actionLabels[log.action] ?? log.action}{" "}
                                    {getAdminResource(log.entity)?.singular ?? log.entity}
                                </span>
                                <time
                                    dateTime={log.createdAt.toISOString()}
                                    className="text-xs text-ink-muted"
                                >
                                    {log.createdAt.toLocaleString("id-ID", {
                                        dateStyle: "medium",
                                        timeStyle: "short",
                                        timeZone: "Asia/Jakarta",
                                    })}
                                </time>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="p-6 text-sm text-ink-muted">
                        Belum ada perubahan yang tercatat.
                    </p>
                )}
            </div>
        </section>
    );
}
