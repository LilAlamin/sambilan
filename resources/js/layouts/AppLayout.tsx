import { Form, Head, Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

import type { SharedProps } from '../types';

interface AppLayoutProps {
    title?: string;
    children: ReactNode;
}

export default function AppLayout({ title, children }: AppLayoutProps) {
    const page = usePage<SharedProps>();
    const user = page.props.auth?.user ?? null;
    const isEmployer = user?.active_mode === 'employer';
    const flashToast = typeof page.flash?.toast === 'string' ? page.flash.toast : null;
    const statusMessage = typeof page.props.status === 'string' ? page.props.status : null;
    const notice = flashToast ?? statusMessage;

    const accentBorder = isEmployer ? 'border-indigo-200/80' : 'border-emerald-200/80';
    const modeBadgeClass = isEmployer
        ? 'bg-indigo-100 text-indigo-800 border-indigo-200'
        : 'bg-emerald-100 text-emerald-800 border-emerald-200';

    return (
        <div className="flex min-h-screen flex-col bg-stone-50 text-stone-900">
            {title && <Head title={`${title} — Sambilan`} />}

            <header className={`sticky top-0 z-30 border-b bg-white/95 backdrop-blur ${accentBorder}`}>
                <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
                    <div className="flex items-center gap-6">
                        <Link
                            href="/"
                            className="flex items-center gap-2 text-lg font-semibold tracking-tight text-stone-900"
                        >
                            <span
                                className={`inline-flex size-8 items-center justify-center rounded-lg text-sm font-bold text-white ${
                                    isEmployer ? 'bg-indigo-600' : 'bg-emerald-600'
                                }`}
                            >
                                S
                            </span>
                            <span>Sambilan</span>
                        </Link>

                        <nav aria-label="Navigasi utama" className="flex items-center gap-1 sm:gap-2">
                            {!user && (
                                <Link
                                    href="/gigs"
                                    className="rounded-lg px-3 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-100 hover:text-stone-950"
                                >
                                    Cari Side Gig
                                </Link>
                            )}

                            {user && !isEmployer && (
                                <>
                                    <Link
                                        href="/gigs"
                                        className="rounded-lg px-3 py-2 text-sm font-medium text-stone-700 transition hover:bg-emerald-50 hover:text-emerald-900"
                                    >
                                        Cari Side Gig
                                    </Link>
                                    <Link
                                        href="/applications"
                                        className="rounded-lg px-3 py-2 text-sm font-medium text-stone-700 transition hover:bg-emerald-50 hover:text-emerald-900"
                                    >
                                        Lamaran Saya
                                    </Link>
                                    <Link
                                        href="/chat"
                                        className="rounded-lg px-3 py-2 text-sm font-medium text-stone-700 transition hover:bg-emerald-50 hover:text-emerald-900"
                                    >
                                        Chat
                                    </Link>
                                </>
                            )}

                            {user && isEmployer && (
                                <>
                                    <Link
                                        href="/employer/dashboard"
                                        className="rounded-lg px-3 py-2 text-sm font-medium text-stone-700 transition hover:bg-indigo-50 hover:text-indigo-900"
                                    >
                                        Dashboard
                                    </Link>
                                    <Link
                                        href="/employer/gigs"
                                        className="rounded-lg px-3 py-2 text-sm font-medium text-stone-700 transition hover:bg-indigo-50 hover:text-indigo-900"
                                    >
                                        Kelola Lowongan
                                    </Link>
                                    <Link
                                        href="/chat"
                                        className="rounded-lg px-3 py-2 text-sm font-medium text-stone-700 transition hover:bg-indigo-50 hover:text-indigo-900"
                                    >
                                        Chat
                                    </Link>
                                    <Link
                                        href="/employer/gigs/create"
                                        className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
                                    >
                                        + Pasang Gig
                                    </Link>
                                </>
                            )}
                        </nav>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">
                        {user ? (
                            <>
                                <span
                                    className={`hidden rounded-full border px-2.5 py-1 text-xs font-medium sm:inline-flex ${modeBadgeClass}`}
                                >
                                    {isEmployer ? 'Mode Pemberi Gig' : 'Mode Pencari Gig'}
                                </span>

                                <Form action="/mode-switches" method="post">
                                    {({ processing }) => (
                                        <>
                                            <input
                                                type="hidden"
                                                name="mode"
                                                value={isEmployer ? 'seeker' : 'employer'}
                                            />
                                            <button
                                                type="submit"
                                                disabled={processing}
                                                className="cursor-pointer rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-800 transition hover:bg-stone-100 disabled:opacity-60 sm:text-sm"
                                            >
                                                {isEmployer ? 'Ke Pencari Gig →' : 'Ke Pemberi Gig →'}
                                            </button>
                                        </>
                                    )}
                                </Form>

                                <Link
                                    href="/profile"
                                    className="rounded-lg px-2.5 py-1.5 text-sm font-medium text-stone-700 transition hover:bg-stone-100"
                                >
                                    {user.name}
                                </Link>

                                <Link
                                    href="/logout"
                                    method="post"
                                    as="button"
                                    className="cursor-pointer rounded-lg px-2.5 py-1.5 text-sm font-medium text-stone-600 transition hover:bg-rose-50 hover:text-rose-700"
                                >
                                    Keluar
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="rounded-lg px-3 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-100"
                                >
                                    Masuk
                                </Link>
                                <Link
                                    href="/register"
                                    className="rounded-lg bg-emerald-600 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
                                >
                                    Daftar
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </header>

            {notice && (
                <div className="mx-auto mt-4 w-full max-w-6xl px-4 sm:px-6">
                    <div
                        role="status"
                        aria-live="polite"
                        className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900"
                    >
                        {notice}
                    </div>
                </div>
            )}

            <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">{children}</main>

            <footer className="border-t border-stone-200 bg-white">
                <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 py-6 text-xs text-stone-500 sm:flex-row sm:items-center sm:px-6">
                    <p>Sambilan — Platform side gig lokal &amp; freelance remote.</p>
                    <p>Satu akun untuk mencari maupun membuka pekerjaan sambilan.</p>
                </div>
            </footer>
        </div>
    );
}
