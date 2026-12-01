"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "faunaheaven-theme";

// The theme lives on <html class="dark">, set before paint by the script in
// the root layout. This store just mirrors that class.
function subscribe(onChange: () => void) {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
    });
    return () => observer.disconnect();
}
const isDark = () => document.documentElement.classList.contains("dark");

export function ThemeToggle() {
    const dark = useSyncExternalStore(subscribe, isDark, () => false);
    function toggle() {
        const next = !dark;
        const root = document.documentElement;
        // Fade colours for this one switch only (see .theme-transition).
        root.classList.add("theme-transition");
        root.classList.toggle("dark", next);
        window.setTimeout(() => root.classList.remove("theme-transition"), 350);
        try {
            localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
        } catch {
            // Storage unavailable (private mode); the choice lasts this visit.
        }
    }
    return (
        <button
            type="button"
            onClick={toggle}
            aria-label={dark ? "Gunakan tema terang" : "Gunakan tema gelap"}
            title={dark ? "Tema terang" : "Tema gelap"}
            className="rounded-full border border-line-strong p-2 text-ink-soft hover:bg-mint"
        >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
    );
}
