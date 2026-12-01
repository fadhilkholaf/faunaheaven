import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    // Don't let `next dev` write AGENTS.md (agent hints / feedback prompts).
    agentRules: false,
    cacheComponents: false,
    partialPrefetching: false,
    reactCompiler: true,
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
