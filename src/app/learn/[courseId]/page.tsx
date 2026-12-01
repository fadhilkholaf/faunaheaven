import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Coins } from "lucide-react";
import { prisma } from "../../../lib/prisma";
import { getCurrentUser } from "../../../lib/server-auth";
import { ModuleComplete } from "../../../components/module-complete";
import { SiteNav } from "../../../components/site-nav";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "Belajar",
    robots: { index: false, follow: false },
};

export default async function LearnPage({
    params,
    searchParams,
}: {
    params: Promise<{ courseId: string }>;
    searchParams: Promise<{ module?: string }>;
}) {
    const user = await getCurrentUser();
    if (!user) redirect("/login");
    const { courseId } = await params;
    const { module: selectedModuleId } = await searchParams;
    const course = await prisma.course.findUnique({
        where: { id: courseId },
        include: {
            modules: { orderBy: { position: "asc" } },
            progress: { where: { userId: user.id } },
        },
    });
    if (!course) notFound();
    const [enrollment, wallet] = await Promise.all([
        prisma.courseEnrollment.findUnique({
            where: { userId_courseId: { userId: user.id, courseId } },
        }),
        prisma.wallet.findUnique({ where: { userId: user.id } }),
    ]);
    if (!enrollment) redirect(`/courses/${course.slug}`);
    const completed = new Set(course.progress.map((item) => item.moduleId));
    const current =
        course.modules.find((module) => module.id === selectedModuleId) ??
        course.modules.find((module) => !completed.has(module.id)) ??
        course.modules[course.modules.length - 1];
    const currentIndex = course.modules.findIndex(
        (module) => module.id === current.id,
    );
    const previous = course.modules[currentIndex - 1];
    const next = course.modules[currentIndex + 1];
    const percent = Math.round((completed.size / course.modules.length) * 100);
    return (
        <main className="min-h-screen bg-paper text-ink">
            <SiteNav />
            <header className="border-b border-line bg-surface">
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-6">
                    <Link
                        href={`/courses/${course.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-bold text-forest-fg"
                    >
                        <ArrowLeft size={16} /> {course.title}
                    </Link>
                    <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1 rounded-full bg-gold-soft px-3 py-2 text-sm font-bold text-gold-fg">
                            <Coins size={15} /> {wallet?.coins ?? 0}
                        </span>
                        <span className="text-sm font-bold text-ink-muted">
                            {percent}% selesai
                        </span>
                    </div>
                </div>
                <div className="h-1 bg-mint">
                    <div
                        className="h-full bg-forest transition-all"
                        style={{ width: `${percent}%` }}
                    />
                </div>
            </header>
            <section className="mx-auto grid max-w-6xl gap-8 px-6 py-10 lg:grid-cols-[260px_1fr]">
                <aside className="rounded-[24px] border border-line bg-surface p-5">
                    <p className="mb-4 text-xs font-bold tracking-wider text-coral uppercase">
                        Modul kursus
                    </p>
                    <ol className="space-y-2">
                        {course.modules.map((module) => (
                            <li key={module.id}>
                                <Link
                                    href={`/learn/${course.id}?module=${module.id}`}
                                    className={`flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left text-sm transition hover:bg-mint ${current.id === module.id ? "bg-mint font-bold text-forest-fg" : "text-ink-muted"}`}
                                >
                                    <span>
                                        {completed.has(module.id) ? (
                                            <CheckCircle2 size={17} />
                                        ) : (
                                            module.position
                                        )}
                                    </span>
                                    {module.title}
                                </Link>
                            </li>
                        ))}
                    </ol>
                </aside>
                <article className="rounded-[30px] border border-line bg-surface p-7 sm:p-10">
                    <p className="text-xs font-bold tracking-[0.16em] text-coral uppercase">
                        Modul {current.position} · {current.durationMin}{" "}
                        menit
                    </p>
                    <h1 className="mt-4 font-serif text-4xl text-ink sm:text-5xl">
                        {current.title}
                    </h1>
                    <p className="mt-5 text-lg leading-8 text-ink-muted">
                        {current.summary}
                    </p>
                    <div className="prose prose-stone mt-10 max-w-none text-ink-soft">
                        <p>{current.content}</p>
                        <p>
                            Saat belajar, simpan satu pertanyaan: seperti apa cara memberi lebih banyak ruang bagi kehidupan ini di sekitarmu?
                        </p>
                    </div>
                    <ModuleComplete
                        key={current.id}
                        courseId={course.id}
                        moduleId={current.id}
                        complete={completed.has(current.id)}
                    />
                    <div className="mt-10 flex items-center justify-between border-t border-line pt-6">
                        <div>
                            {previous && (
                                <Link
                                    href={`/learn/${course.id}?module=${previous.id}`}
                                    className="text-sm font-bold text-ink-muted hover:text-forest-fg"
                                >
                                    ← Sebelumnya
                                </Link>
                            )}
                        </div>
                        <div>
                            {next && (
                                <Link
                                    href={`/learn/${course.id}?module=${next.id}`}
                                    className="rounded-full bg-forest px-5 py-3 text-sm font-bold text-white"
                                >
                                    Modul berikutnya →
                                </Link>
                            )}
                        </div>
                    </div>
                </article>
            </section>
        </main>
    );
}
