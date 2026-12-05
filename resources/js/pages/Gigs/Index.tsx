import { Link } from '@inertiajs/react';

import GigCard from '../../components/GigCard';
import AppLayout from '../../layouts/AppLayout';
import type { ApplicationStatus, Category, Gig } from '../../types';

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

export default function Index({ gigs, categories, filters, appliedStatuses = {} }: Props) {
    const hasActiveFilter = Boolean(filters.q || filters.category || filters.work_type || filters.pay_type);

    return (
        <AppLayout title="Cari Side Gig">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
                        Jelajahi Side Gig
                    </h1>
                    <p className="mt-1 text-sm text-stone-600">
                        Temukan pekerjaan sambilan lokal maupun remote sesuai keahlian dan waktumu.
                    </p>
                </div>
                <span className="text-sm font-medium text-stone-600">{gigs.length} lowongan tersedia</span>
            </div>

            <search className="mt-6 block rounded-2xl border border-stone-200 bg-white p-4 shadow-xs sm:p-5">
                <form action="/gigs" method="get" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    <div className="space-y-1 lg:col-span-2">
                        <label htmlFor="q" className="block text-xs font-medium text-stone-700">
                            Kata kunci atau lokasi
                        </label>
                        <input
                            id="q"
                            name="q"
                            type="search"
                            spellCheck={false}
                            enterKeyHint="search"
                            defaultValue={filters.q}
                            placeholder="Contoh: barista, desain, Kemang..."
                            className="min-h-11 w-full rounded-xl border border-stone-300 bg-white px-3.5 text-sm text-stone-900 focus-visible:outline-2 focus-visible:outline-emerald-600"
                        />
                    </div>

                    <div className="space-y-1">
                        <label htmlFor="category" className="block text-xs font-medium text-stone-700">
                            Kategori
                        </label>
                        <select
                            id="category"
                            name="category"
                            defaultValue={filters.category}
                            className="min-h-11 w-full rounded-xl border border-stone-300 bg-white px-3 text-sm text-stone-900 focus-visible:outline-2 focus-visible:outline-emerald-600"
                        >
                            <option value="">Semua Kategori</option>
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.slug}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="space-y-1">
                        <label htmlFor="work_type" className="block text-xs font-medium text-stone-700">
                            Tipe Kerja
                        </label>
                        <select
                            id="work_type"
                            name="work_type"
                            defaultValue={filters.work_type}
                            className="min-h-11 w-full rounded-xl border border-stone-300 bg-white px-3 text-sm text-stone-900 focus-visible:outline-2 focus-visible:outline-emerald-600"
                        >
                            <option value="">Semua Tipe</option>
                            <option value="onsite">Di Lokasi (Onsite)</option>
                            <option value="remote">Remote / Online</option>
                            <option value="hybrid">Hybrid</option>
                        </select>
                    </div>

                    <div className="space-y-1">
                        <label htmlFor="pay_type" className="block text-xs font-medium text-stone-700">
                            Skema Bayaran
                        </label>
                        <select
                            id="pay_type"
                            name="pay_type"
                            defaultValue={filters.pay_type}
                            className="min-h-11 w-full rounded-xl border border-stone-300 bg-white px-3 text-sm text-stone-900 focus-visible:outline-2 focus-visible:outline-emerald-600"
                        >
                            <option value="">Semua Skema</option>
                            <option value="hourly">Per Jam</option>
                            <option value="daily">Per Hari</option>
                            <option value="fixed">Borongan / Proyek</option>
                        </select>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:col-span-2 lg:col-span-5">
                        <button
                            type="submit"
                            className="min-h-11 cursor-pointer rounded-xl bg-emerald-600 px-5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                        >
                            Terapkan Filter
                        </button>
                        {hasActiveFilter && (
                            <Link
                                href="/gigs"
                                className="inline-flex min-h-11 items-center rounded-xl border border-stone-300 px-4 text-sm font-medium text-stone-700 hover:bg-stone-50"
                            >
                                Reset
                            </Link>
                        )}
                    </div>
                </form>
            </search>

            {gigs.length > 0 ? (
                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {gigs.map((gig) => (
                        <GigCard key={gig.id} gig={gig} applicationStatus={appliedStatuses[String(gig.id)]} />
                    ))}
                </div>
            ) : (
                <div className="mt-8 rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center">
                    <p className="text-base font-medium text-stone-800">
                        Belum ada lowongan yang cocok dengan filter tersebut.
                    </p>
                    <p className="mt-1 text-sm text-stone-500">
                        Coba ubah kata kunci atau reset filter untuk melihat semua side gig.
                    </p>
                    {hasActiveFilter && (
                        <Link
                            href="/gigs"
                            className="mt-4 inline-flex rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                        >
                            Tampilkan Semua Lowongan
                        </Link>
                    )}
                </div>
            )}
        </AppLayout>
    );
}
