import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowRight, Menu } from 'lucide-react';
import type { ReactNode } from 'react';

import { SambilanMark } from '@/components/landing/LandingIllustrations';
import SambilanFooter from '@/components/SambilanFooter';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import type { SharedProps } from '@/types';

interface PublicLayoutProps {
    title: string;
    badge?: string;
    heading: string;
    subheading: string;
    heroActions?: ReactNode;
    children: ReactNode;
}

const navLinks = [
    { href: '/', label: 'Beranda', exact: true },
    { href: '/gigs', label: 'Cari Sambilan', exact: false },
    { href: '/cara-kerja', label: 'Cara Kerja', exact: true },
    { href: '/untuk-pemberi-gig', label: 'Pemberi Sambilan', exact: true },
    { href: '/bantuan', label: 'Bantuan', exact: true },
];

function isActive(url: string, href: string, exact: boolean): boolean {
    const pathname = url.split('?')[0] ?? '/';
    return exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

export default function PublicLayout({ title, badge, heading, subheading, heroActions, children }: PublicLayoutProps) {
    const page = usePage<SharedProps>();
    const user = page.props.auth?.user ?? null;
    const isSuperAdmin = user?.role === 'super_admin';
    const dashboardHref = isSuperAdmin
        ? '/admin/dashboard'
        : user?.active_mode === 'employer'
          ? '/employer/dashboard'
          : '/dashboard';

    return (
        <div className="flex min-h-screen flex-col bg-white text-slate-950 antialiased">
            <Head title={`${title} — Sambilan`} />

            <section className="relative bg-gradient-to-b from-[#cbe7ee] via-[#e2f2f6] to-white pt-5 pb-12">
                <header className="relative z-20 mx-auto max-w-5xl px-4 sm:px-6">
                    <div className="flex items-center justify-between gap-4 rounded-full border border-white/80 bg-white/95 px-4 py-2.5 shadow-lg shadow-sky-900/10 backdrop-blur sm:px-5">
                        <Link
                            href="/"
                            className="flex items-center gap-2 text-base font-bold tracking-tight text-slate-950 sm:text-lg"
                        >
                            <SambilanMark className="size-7 text-slate-950" />
                            <span>Sambilan</span>
                        </Link>

                        <nav
                            aria-label="Navigasi publik"
                            className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex"
                        >
                            {navLinks.map((item) => {
                                const active = isActive(page.url, item.href, item.exact);
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        aria-current={active ? 'page' : undefined}
                                        className={cn(
                                            'transition hover:text-slate-950',
                                            active && 'font-semibold text-slate-950',
                                        )}
                                    >
                                        {item.label}
                                    </Link>
                                );
                            })}
                        </nav>

                        <div className="flex items-center gap-2 sm:gap-3">
                            {user ? (
                                <>
                                    {!isSuperAdmin && (
                                        <Link
                                            href="/chat"
                                            className="hidden rounded-full px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 sm:inline-flex"
                                        >
                                            Chat
                                        </Link>
                                    )}
                                    <Link
                                        href={dashboardHref}
                                        className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
                                    >
                                        <span>{isSuperAdmin ? 'Panel Admin' : 'Buka Aplikasi'}</span>
                                        <ArrowRight className="size-3.5" />
                                    </Link>
                                </>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        className="hidden rounded-full px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:text-slate-950 sm:inline-flex"
                                    >
                                        Masuk
                                    </Link>
                                    <Link
                                        href="/register"
                                        className="inline-flex items-center rounded-full bg-slate-950 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
                                    >
                                        Mulai Gratis
                                    </Link>
                                </>
                            )}

                            <DropdownMenu>
                                <DropdownMenuTrigger
                                    aria-label="Buka menu navigasi"
                                    className="grid size-9 place-content-center rounded-full text-slate-700 transition hover:bg-slate-100 md:hidden"
                                >
                                    <Menu className="size-5" />
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-52">
                                    {navLinks.map((item) => (
                                        <DropdownMenuItem key={item.href} asChild>
                                            <Link href={item.href}>{item.label}</Link>
                                        </DropdownMenuItem>
                                    ))}
                                    {!user && (
                                        <>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem asChild>
                                                <Link href="/login">Masuk</Link>
                                            </DropdownMenuItem>
                                            <DropdownMenuItem asChild>
                                                <Link href="/register">Mulai Gratis</Link>
                                            </DropdownMenuItem>
                                        </>
                                    )}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>
                </header>

                <div className="mx-auto max-w-4xl px-4 pt-12 text-center sm:px-6 sm:pt-16">
                    {badge && (
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/85 px-3.5 py-1 text-xs font-semibold text-slate-800 shadow-xs">
                            <span className="size-1.5 rounded-full bg-[#4B6BFB]" aria-hidden="true" />
                            {badge}
                        </span>
                    )}
                    <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-bold tracking-[-0.035em] text-slate-950 sm:text-5xl sm:leading-[1.08]">
                        {heading}
                    </h1>
                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                        {subheading}
                    </p>
                    {heroActions && (
                        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">{heroActions}</div>
                    )}
                </div>
            </section>

            <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-14">{children}</main>

            <SambilanFooter />
        </div>
    );
}
