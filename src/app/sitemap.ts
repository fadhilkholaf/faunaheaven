import type { MetadataRoute } from "next";
import { prisma } from "../lib/prisma";
import { siteUrl } from "../lib/site";

// Built per request so new courses/articles appear without a redeploy, and so
// `next build` does not need a database.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const base = siteUrl();
    const url = (path: string) => new URL(path, base).toString();
    const [courses, journals] = await Promise.all([
        prisma.course.findMany({ select: { slug: true, updatedAt: true } }),
        prisma.journal.findMany({ select: { slug: true, updatedAt: true } }),
    ]);
    return [
        { url: url("/"), changeFrequency: "weekly", priority: 1 },
        { url: url("/journal"), changeFrequency: "weekly", priority: 0.8 },
        { url: url("/leaderboard"), changeFrequency: "daily", priority: 0.5 },
        { url: url("/faq"), changeFrequency: "monthly", priority: 0.4 },
        ...courses.map((course) => ({
            url: url(`/courses/${course.slug}`),
            lastModified: course.updatedAt,
            priority: 0.7,
        })),
        ...journals.map((journal) => ({
            url: url(`/journal/${journal.slug}`),
            lastModified: journal.updatedAt,
            priority: 0.6,
        })),
    ];
}
