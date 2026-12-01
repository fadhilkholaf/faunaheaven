"use client";

import { useRouter } from "next/navigation";
import { authClient } from "../lib/auth-client";

export function SignOutButton() {
    const router = useRouter();
    async function signOut() {
        await authClient.signOut();
        router.refresh();
    }
    return (
        <button
            type="button"
            onClick={signOut}
            className="text-sm font-semibold text-ink-soft transition hover:text-forest-fg"
        >
            Keluar
        </button>
    );
}
