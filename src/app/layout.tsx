import type { Metadata, Viewport } from "next";
import { DM_Sans, Lora, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { sharedOpenGraph, site, siteUrl } from "../lib/site";

const fontSans = DM_Sans({
    subsets: ["latin"],
    variable: "--font-sans",
});

const fontSerif = Lora({
    subsets: ["latin"],
    variable: "--font-serif",
});

const fontMono = IBM_Plex_Mono({
    subsets: ["latin"],
    variable: "--font-mono",
    weight: ["400"],
});

// Runs before first paint so dark mode never flashes light. Falls back to the
// OS preference when the visitor has not chosen a theme.
const themeScript = `try{var t=localStorage.getItem("faunaheaven-theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

const description = site.description;

export const metadata: Metadata = {
    metadataBase: siteUrl(),
    title: {
        default: `${site.name} — ${site.tagline}`,
        template: `%s · ${site.name}`,
    },
    description,
    applicationName: site.name,
    keywords: [
        "satwa liar Indonesia",
        "satwa dilindungi",
        "konservasi",
        "edukasi lingkungan",
        "materi satwa dilindungi",
        "kuis satwa",
        "IUCN",
        "FaunaDex",
    ],
    category: "education",
    openGraph: {
        ...sharedOpenGraph,
        type: "website",
        title: `${site.name} — ${site.tagline}`,
        description,
        url: "/",
    },
    twitter: {
        card: "summary_large_image",
        title: `${site.name} — ${site.tagline}`,
        description,
    },
    formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: site.colors.paper },
        { media: "(prefers-color-scheme: dark)", color: site.colors.paperDark },
    ],
    colorScheme: "light dark",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html
            lang="id"
            className={`${fontSans.variable} ${fontSerif.variable} ${fontMono.variable} h-full antialiased`}
            // The theme script below sets the "dark" class before hydration.
            suppressHydrationWarning
        >
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            <body className="flex min-h-full flex-col bg-paper text-ink">
                {children}
            </body>
        </html>
    );
}
