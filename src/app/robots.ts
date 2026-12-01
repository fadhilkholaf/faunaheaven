import type { MetadataRoute } from "next";
import { siteUrl } from "../lib/site";

export default function robots(): MetadataRoute.Robots {
    const base = siteUrl();
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: ["/admin", "/api/", "/profile", "/learn/"],
        },
        sitemap: new URL("/sitemap.xml", base).toString(),
        host: base.origin,
    };
}
