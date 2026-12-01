import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "../../components/auth-form";
import { SiteNav } from "../../components/site-nav";
export const metadata: Metadata = {
    title: "Daftar",
    description:
        "Buat akun FaunaHeaven gratis dan mulai belajar tentang alam.",
    alternates: { canonical: "/signup" },
};

export default function SignupPage() {
    return (
        <main className="min-h-screen bg-paper">
            <SiteNav />
            <div className="flex min-h-[calc(100vh-72px)] items-center justify-center px-6 py-10">
            <section className="w-full max-w-md rounded-[28px] border border-line bg-surface p-8 shadow-xl">
                <Link href="/" className="font-bold text-forest-fg">
                    ← FaunaHeaven
                </Link>
                <h1 className="mt-10 font-serif text-4xl text-ink">
                    Mulai menjelajah.
                </h1>
                <p className="mt-3 mb-8 text-ink-muted">
                    Buat akun gratis dan pelajari alam bersama kami.
                </p>
                <AuthForm mode="signup" />
                <p className="mt-6 text-center text-sm text-ink-muted">
                    Sudah punya akun?{" "}
                    <Link href="/login" className="font-bold text-forest-fg">
                        Masuk
                    </Link>
                </p>
            </section>
            </div>
        </main>
    );
}
