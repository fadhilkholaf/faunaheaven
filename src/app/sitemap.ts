import type { MetadataRoute } from "next";
import { prisma } from "../lib/prisma";
import { siteUrl } from "../lib/site";

// Built per request so new materi appear without a redeploy, and so
// `next build` does not need a database.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const base = siteUrl();
    const url = (path: string) => new URL(path, base).toString();
    const journals = await prisma.journal.findMany({
        select: { slug: true, updatedAt: true },
    });
    return [
        { url: url("/"), changeFrequency: "weekly", priority: 1 },
        { url: url("/materi"), changeFrequency: "weekly", priority: 0.9 },
        { url: url("/kuis"), changeFrequency: "weekly", priority: 0.8 },
        { url: url("/leaderboard"), changeFrequency: "daily", priority: 0.5 },
        { url: url("/faq"), changeFrequency: "monthly", priority: 0.4 },
        ...journals.map((journal) => ({
            url: url(`/materi/${journal.slug}`),
            lastModified: journal.updatedAt,
            priority: 0.7,
        })),
        ...journals.map((journal) => ({
            url: url(`/kuis/${journal.slug}`),
            lastModified: journal.updatedAt,
            priority: 0.6,
        })),
    ];
}
