import { prisma } from "../lib/prisma";
import { getCurrentUser } from "../lib/server-auth";
import { MainNav } from "./main-nav";

/**
 * Server wrapper for the main navigation: loads the signed-in user's display
 * name, coin balance and role so every page shows the same, current header.
 * Client actions call `router.refresh()` to update it.
 */
export async function SiteNav() {
    const user = await getCurrentUser();
    if (!user) return <MainNav />;
    const [wallet, profile, account] = await Promise.all([
        prisma.wallet.findUnique({
            where: { userId: user.id },
            select: { coins: true },
        }),
        prisma.userProfile.findUnique({
            where: { userId: user.id },
            select: { displayName: true },
        }),
        prisma.user.findUnique({
            where: { id: user.id },
            select: { role: true },
        }),
    ]);
    return (
        <MainNav
            userName={profile?.displayName || user.name}
            coins={wallet?.coins ?? 0}
            isAdmin={account?.role === "ADMIN"}
        />
    );
}
