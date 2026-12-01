// Site-wide identity used by metadata, the manifest, OG images and the sitemap.

export const site = {
    name: "FaunaHeaven",
    tagline: "Belajar tentang alam",
    description:
        "Belajar mengenal satwa dilindungi Indonesia lewat materi singkat dan kuis berhadiah koin. Kumpulkan kartu FaunaDex lewat EcoKuji.",
    locale: "id_ID",
    colors: {
        forest: "#1b4332",
        coral: "#bc8a5f",
        paper: "#f8f7f0",
        paperDark: "#101c17",
    },
};

/**
 * Open Graph fields every page shares. Next.js replaces (does not merge) a
 * parent's `openGraph` when a page sets its own, so spread this in.
 */
export const sharedOpenGraph = {
    siteName: site.name,
    locale: site.locale,
} as const;

/**
 * Absolute origin of the site, for canonical URLs and social previews.
 * Set NEXT_PUBLIC_SITE_URL in production (falls back to BETTER_AUTH_URL).
 */
export function siteUrl() {
    const raw =
        process.env.NEXT_PUBLIC_SITE_URL ??
        process.env.BETTER_AUTH_URL ??
        "http://localhost:3000";
    try {
        return new URL(raw);
    } catch {
        return new URL("http://localhost:3000");
    }
}

/**
 * WhatsApp chat link for the contact person, from WHATSAPP_NUMBER (country
 * code + number, e.g. 6281234567890; spaces, dashes and a leading + or 0 are
 * fine). Returns null when it is not configured.
 */
export function whatsappUrl(
    message = "Halo tim FaunaHeaven, saya ingin bertanya.",
    raw = process.env.WHATSAPP_NUMBER,
) {
    let digits = (raw ?? "").replace(/\D/g, "");
    // Local Indonesian format (08…) → international (628…).
    if (digits.startsWith("0")) digits = `62${digits.slice(1)}`;
    if (digits.length < 8) return null;
    return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Paw-print glyph (Lucide "paw-print", 24×24 viewBox, stroke-based). */
export const pawPrint = {
    circles: [
        { cx: 11, cy: 4, r: 2 },
        { cx: 18, cy: 8, r: 2 },
        { cx: 20, cy: 16, r: 2 },
    ],
    path: "M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z",
};
