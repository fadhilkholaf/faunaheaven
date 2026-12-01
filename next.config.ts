import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    // Don't let `next dev` write AGENTS.md (agent hints / feedback prompts).
    agentRules: false,
    cacheComponents: false,
    partialPrefetching: false,
    reactCompiler: true,
    // The journal became the quiz section; keep old links working.
    async redirects() {
        return [
            { source: "/journal", destination: "/kuis", permanent: true },
            { source: "/journal/:slug", destination: "/kuis/:slug", permanent: true },
        ];
    },
    turbopack: {
        rules: {
            "*.css": {
                loaders: ["@tailwindcss/turbopack"],
                as: "*.css",
            },
        },
    },
};

export default nextConfig;
