import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "../../lib/prisma";
import { getCurrentUser } from "../../lib/server-auth";
import { adminResources } from "../../lib/admin/resources";
import { SiteNav } from "../../components/site-nav";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: { default: "Admin", template: "%s · Admin FaunaHeaven" },
    robots: { index: false, follow: false },
};

const groups = ["Konten", "Gamifikasi", "Komunitas"] as const;

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const user = await getCurrentUser();
    if (!user) redirect("/login");
    const account = await prisma.user.findUnique({
        where: { id: user.id },
        select: { role: true },
    });
    if (account?.role !== "ADMIN") redirect("/");
    const linkClass =
        "block rounded-xl px-3 py-2 whitespace-nowrap hover:bg-mint hover:text-forest-fg";
    return (
        <main className="min-h-screen bg-paper text-ink">
            <SiteNav />
            <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 md:flex-row md:gap-8 lg:px-10">
                <aside className="md:w-52 md:shrink-0">
                    <nav
                        aria-label="Navigasi admin"
                        className="flex gap-1 overflow-x-auto pb-2 text-sm font-semibold text-ink-soft md:block md:space-y-6 md:overflow-visible md:pb-0"
                    >
                        <Link className={linkClass} href="/admin">
                            Ringkasan
                        </Link>
                        {groups.map((group) => (
                            <div key={group} className="contents md:block">
                                <p className="hidden px-3 pb-1 text-[11px] font-bold tracking-wider text-ink-muted uppercase md:block">
                                    {group}
                                </p>
                                {adminResources
                                    .filter((resource) => resource.group === group)
                                    .map((resource) => (
                                        <Link
                                            key={resource.key}
                                            className={linkClass}
                                            href={`/admin/${resource.key}`}
                                        >
                                            {resource.title}
                                        </Link>
                                    ))}
                            </div>
                        ))}
                    </nav>
                </aside>
                <div className="min-w-0 flex-1">{children}</div>
            </div>
        </main>
    );
}
