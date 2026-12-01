import { RARITIES } from "../lib/reward-rules";

export const rarityNames: Record<string, string> = {
    N: "Normal",
    R: "Rare",
    SR: "Super Rare",
    SSR: "Special Super Rare",
    UR: "Ultra Rare",
    MUR: "Last One",
};

// Tier colours from the original EcoKuji; white text reads on all of them in
// both themes.
const rarityStyles: Record<string, string> = {
    N: "bg-zinc-500",
    R: "bg-blue-700",
    SR: "bg-purple-700",
    SSR: "bg-amber-600",
    UR: "bg-red-600",
    MUR: "bg-gradient-to-r from-pink-500 to-red-600",
};

/** Highest tier first. */
export const raritiesDescending = [...RARITIES].reverse();

export function RarityBadge({
    rarity,
    className = "",
}: {
    rarity: string;
    className?: string;
}) {
    return (
        <span
            title={rarityNames[rarity] ?? rarity}
            className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide text-white ${rarityStyles[rarity] ?? "bg-zinc-500"} ${className}`}
        >
            {rarity}
        </span>
    );
}
