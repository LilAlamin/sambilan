import { Form, Head, Link, usePage } from '@inertiajs/react';
import { ArrowRight, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { useEffect, useState } from 'react';

import GigCard from '@/components/GigCard';
import { SambilanMark } from '@/components/landing/LandingIllustrations';
import { Input, InputGroup } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { ApplicationStatus, Category, Gig, SharedProps } from '@/types';

interface Filters {
    q: string;
    category: string;
    work_type: string;
    pay_type: string;
}

interface Props {
    gigs: Gig[];
    categories: Category[];
    filters: Filters;
    appliedStatuses?: Record<string, ApplicationStatus>;
}

const ALL_VALUE = '__all__';

export default function Index({ gigs, categories, filters, appliedStatuses = {} }: Props) {
    const page = usePage<SharedProps>();
    const user = page.props.auth?.user ?? null;
    const isSuperAdmin = user?.role === 'super_admin';
    const isEmployer = user?.active_mode === 'employer';
    const flashToast = typeof page.flash?.toast === 'string' ? page.flash.toast : null;
    const statusMessage = typeof page.props.status === 'string' ? page.props.status : null;
    const notice = flashToast ?? statusMessage;

    const [category, setCategory] = useState(filters.category || ALL_VALUE);
    const [workType, setWorkType] = useState(filters.work_type || ALL_VALUE);
    const [payType, setPayType] = useState(filters.pay_type || ALL_VALUE);

    useEffect(() => {
        setCategory(filters.category || ALL_VALUE);
        setWorkType(filters.work_type || ALL_VALUE);
        setPayType(filters.pay_type || ALL_VALUE);
    }, [filters.category, filters.work_type, filters.pay_type]);

    const hasActiveFilter = Boolean(filters.q || filters.category || filters.work_type || filters.pay_type);

    return (
        <div className="flex min-h-screen flex-col bg-white text-slate-950 antialiased">
            <Head title="Cari Sambilan — Sambilan" />

            {/* Studify-style Sky Header */}
            <section className="relative bg-gradient-to-b from-[#cbe7ee] via-[#def1f5] to-white pt-5 pb-8">
                {/* Floating Pill Navbar */}
                <header className="relative z-20 mx-auto max-w-5xl px-4 sm:px-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-full border border-white/80 bg-white/95 px-4 py-2.5 shadow-lg shadow-sky-900/10 backdrop-blur sm:px-5">
                        <Link
                            href={user ? (isEmployer ? '/employer/dashboard' : '/dashboard') : '/'}
                            className="flex items-center gap-2 text-base font-bold tracking-tight text-slate-950 sm:text-lg"
                        >
                            <SambilanMark className="size-7 text-slate-950" />
                            <span>Sambilan</span>
                        </Link>

                        <nav
                            aria-label="Navigasi utama"
                            className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex"
                        >
                            {!user && (
                                <Link href="/" className="transition hover:text-slate-950">
                                    Beranda
                                </Link>
                            )}
                            {user && !isEmployer && (
                                <Link href="/dashboard" className="transition hover:text-slate-950">
                                    Beranda
                                </Link>
                            )}
                            {user && isEmployer && (
                                <Link href="/employer/dashboard" className="transition hover:text-slate-950">
                                    Dashboard
                                </Link>
                            )}
                            <Link href="/gigs" className="font-semibold text-slate-950">
                                Cari Sambilan
                            </Link>
                            {!user && (
                                <>
                                    <Link href="/cara-kerja" className="transition hover:text-slate-950">
                                        Cara Kerja
                                    </Link>
                                    <Link href="/untuk-pemberi-gig" className="transition hover:text-slate-950">
                                        Pemberi Sambilan
                                    </Link>
                                    <Link href="/bantuan" className="transition hover:text-slate-950">
                                        Bantuan
                                    </Link>
                                </>
                            )}
                            {user && !isEmployer && (
                                <Link href="/applications" className="transition hover:text-slate-950">
                                    Lamaran Saya
                                </Link>
                            )}
                            {user && isEmployer && (
                                <Link href="/employer/gigs" className="transition hover:text-slate-950">
                                    Kelola Lowongan
                                </Link>
                            )}
                            {user && (
                                <Link href="/chat" className="transition hover:text-slate-950">
                                    Chat
                                </Link>
                            )}
                        </nav>

                        <div className="flex items-center gap-2 sm:gap-2.5">
                            {user ? (
                                isSuperAdmin ? (
                                    <>
                                        <Link
                                            href="/admin/dashboard"
                                            className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 sm:text-sm"
                                        >
                                            Panel Admin →
                                        </Link>
                                        <Link
                                            href="/logout"
                                            method="post"
                                            as="button"
                                            className="cursor-pointer rounded-full border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 sm:text-sm"
                                        >
                                            Keluar
                                        </Link>
                                    </>
                                ) : (
                                    <>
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
                                                        className="cursor-pointer rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-100 disabled:opacity-60"
                                                    >
                                                        {isEmployer ? 'Ke Pencari Sambilan →' : 'Ke Pemberi Sambilan →'}
                                                    </button>
                                                </>
                                            )}
                                        </Form>
                                        <Link
                                            href="/profile"
                                            className="hidden rounded-full px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 sm:inline-flex"
                                        >
                                            {user.name}
                                        </Link>
                                        <Link
                                            href="/logout"
                                            method="post"
                                            as="button"
                                            className="cursor-pointer rounded-full bg-slate-950 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 sm:text-sm"
                                        >
                                            Keluar
                                        </Link>
                                    </>
                                )
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        className="rounded-full px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:text-slate-950"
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
                        </div>
                    </div>
                </header>

                {notice && (
                    <div className="mx-auto mt-4 max-w-5xl px-4 sm:px-6">
                        <div
                            role="status"
                            aria-live="polite"
                            className="rounded-2xl border border-emerald-200 bg-white/90 px-4 py-3 text-sm font-medium text-emerald-900 shadow-xs backdrop-blur"
                        >
                            {notice}
                        </div>
                    </div>
                )}

                {/* Centered Page Hero Copy */}
                <div className="mx-auto max-w-4xl px-4 pt-10 pb-8 text-center sm:px-6 sm:pt-12">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/85 px-4 py-1.5 text-xs font-semibold text-slate-800 shadow-xs backdrop-blur">
                        <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
                        <span>{gigs.length} lowongan sambilan tersedia</span>
                    </span>

                    <h1 className="mt-4 text-3xl font-bold tracking-[-0.035em] text-slate-950 sm:text-5xl">
                        Jelajahi Sambilan
                    </h1>
                    <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                        Temukan pekerjaan sambilan lokal maupun remote sesuai keahlian, lokasi, dan waktu luangmu.
                    </p>
                </div>

                {/* Elevated Floating Filter Card */}
                <div className="mx-auto max-w-6xl px-4 sm:px-6">
                    <div className="rounded-3xl border border-white/90 bg-white/95 p-5 shadow-xl shadow-sky-900/10 backdrop-blur sm:p-6">
                        <search>
                            <Form action="/gigs" method="get" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                                <div className="space-y-1.5 lg:col-span-2">
                                    <Label htmlFor="q" className="text-xs font-semibold text-slate-600">
                                        Kata kunci atau lokasi
                                    </Label>
                                    <InputGroup start={<Search />}>
                                        <Input
                                            id="q"
                                            name="q"
                                            type="search"
                                            spellCheck={false}
                                            enterKeyHint="search"
                                            defaultValue={filters.q}
                                            placeholder="Contoh: barista, desain, Kemang..."
                                            className="rounded-full"
                                        />
                                    </InputGroup>
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="category-trigger" className="text-xs font-semibold text-slate-600">
                                        Kategori
                                    </Label>
                                    <input
                                        type="hidden"
                                        name="category"
                                        value={category === ALL_VALUE ? '' : category}
                                    />
                                    <Select value={category} onValueChange={setCategory}>
                                        <SelectTrigger id="category-trigger" className="rounded-full">
                                            <SelectValue placeholder="Semua Kategori" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value={ALL_VALUE}>Semua Kategori</SelectItem>
                                            {categories.map((cat) => (
                                                <SelectItem key={cat.id} value={cat.slug}>
                                                    {cat.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="work-type-trigger" className="text-xs font-semibold text-slate-600">
                                        Tipe Kerja
                                    </Label>
                                    <input
                                        type="hidden"
                                        name="work_type"
                                        value={workType === ALL_VALUE ? '' : workType}
                                    />
                                    <Select value={workType} onValueChange={setWorkType}>
                                        <SelectTrigger id="work-type-trigger" className="rounded-full">
                                            <SelectValue placeholder="Semua Tipe" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value={ALL_VALUE}>Semua Tipe</SelectItem>
                                            <SelectItem value="onsite">Di Lokasi (Onsite)</SelectItem>
                                            <SelectItem value="remote">Remote / Online</SelectItem>
                                            <SelectItem value="hybrid">Hybrid</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="pay-type-trigger" className="text-xs font-semibold text-slate-600">
                                        Skema Bayaran
                                    </Label>
                                    <input type="hidden" name="pay_type" value={payType === ALL_VALUE ? '' : payType} />
                                    <Select value={payType} onValueChange={setPayType}>
                                        <SelectTrigger id="pay-type-trigger" className="rounded-full">
                                            <SelectValue placeholder="Semua Skema" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value={ALL_VALUE}>Semua Skema</SelectItem>
                                            <SelectItem value="hourly">Per Jam</SelectItem>
                                            <SelectItem value="daily">Per Hari</SelectItem>
                                            <SelectItem value="fixed">Borongan / Proyek</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-3 pt-1 sm:col-span-2 lg:col-span-5">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <button
                                            type="submit"
                                            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-slate-950 px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
                                        >
                                            <SlidersHorizontal className="size-4" />
                                            <span>Terapkan Filter</span>
                                        </button>
                                        {hasActiveFilter && (
                                            <Link
                                                href="/gigs"
                                                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                                            >
                                                <RotateCcw className="size-3.5" />
                                                <span>Reset</span>
                                            </Link>
                                        )}
                                    </div>

                                    {user && isEmployer && (
                                        <Link
                                            href="/employer/gigs/create"
                                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-sky-700"
                                        >
                                            <span>Pasang Lowongan Baru</span>
                                            <ArrowRight className="size-4" />
                                        </Link>
                                    )}
                                </div>
                            </Form>
                        </search>

                        {categories.length > 0 && (
                            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                                <span className="mr-1 text-xs font-semibold text-slate-500">Kategori:</span>
                                <Link
                                    href="/gigs"
                                    className={`rounded-full border px-3.5 py-1 text-xs font-medium transition ${
                                        !filters.category
                                            ? 'border-slate-950 bg-slate-950 text-white'
                                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                                    }`}
                                >
                                    Semua
                                </Link>
                                {categories.map((cat) => {
                                    const active = filters.category === cat.slug;
                                    return (
                                        <Link
                                            key={cat.id}
                                            href={`/gigs?category=${encodeURIComponent(cat.slug)}`}
                                            className={`rounded-full border px-3.5 py-1 text-xs font-medium transition ${
                                                active
                                                    ? 'border-slate-950 bg-slate-950 text-white'
                                                    : 'border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-900'
                                            }`}
                                        >
                                            {cat.name}
                                        </Link>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Gig Cards Grid */}
            <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-4 pb-16 sm:px-6">
                {gigs.length > 0 ? (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {gigs.map((gig) => (
                            <GigCard key={gig.id} gig={gig} applicationStatus={appliedStatuses[String(gig.id)]} />
                        ))}
                    </div>
                ) : (
                    <div className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
                        <p className="text-base font-semibold text-slate-900">
                            Belum ada lowongan yang cocok dengan filter tersebut.
                        </p>
                        <p className="mt-1 text-sm text-slate-600">
                            Coba ubah kata kunci atau reset filter untuk melihat semua sambilan.
                        </p>
                        {hasActiveFilter && (
                            <Link
                                href="/gigs"
                                className="mt-4 inline-flex min-h-11 items-center rounded-full bg-slate-950 px-5 text-sm font-semibold text-white hover:bg-slate-800"
                            >
                                Tampilkan Semua Lowongan
                            </Link>
                        )}
                    </div>
                )}
            </main>

            <footer className="border-t border-slate-200 bg-slate-50">
                <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6">
                    <div className="flex items-center gap-2.5 text-sm font-bold text-slate-950">
                        <SambilanMark className="size-6 text-slate-950" />
                        <span>Sambilan</span>
                    </div>
                    <p className="text-xs text-slate-500">
                        Platform kerja sambilan lokal &amp; remote — satu akun untuk mencari dan membuka peluang kerja
                        sambilan.
                    </p>
                </div>
            </footer>
        </div>
    );
}
