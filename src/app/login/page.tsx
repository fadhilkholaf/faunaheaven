import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "../../components/auth-form";
import { SiteNav } from "../../components/site-nav";
export const metadata: Metadata = {
    title: "Masuk",
    description:
        "Masuk ke akun FaunaHeaven-mu.",
    alternates: { canonical: "/login" },
};

export default function LoginPage() {
    return (
        <main className="min-h-screen bg-paper">
            <SiteNav />
            <div className="flex min-h-[calc(100vh-72px)] items-center justify-center px-6 py-10">
            <section className="w-full max-w-md rounded-[28px] border border-line bg-surface p-8 shadow-xl">
                <Link href="/" className="font-bold text-forest-fg">
                    ← FaunaHeaven
                </Link>
                <h1 className="mt-10 font-serif text-4xl text-ink">
                    Selamat datang kembali.
                </h1>
                <p className="mt-3 mb-8 text-ink-muted">
                    Lanjutkan rasa ingin tahumu.
                </p>
                <AuthForm mode="login" />
                <p className="mt-6 text-center text-sm text-ink-muted">
                    Baru di sini?{" "}
                    <Link href="/signup" className="font-bold text-forest-fg">
                        Buat akun
                    </Link>
                </p>
            </section>
            </div>
        </main>
    );
}
