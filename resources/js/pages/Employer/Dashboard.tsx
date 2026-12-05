import { Link } from '@inertiajs/react';

import AppLayout from '@/layouts/AppLayout';
import { applicationStatusMeta, formatBudget, type Gig, type GigApplication, gigStatusMeta } from '@/types';

interface Stats {
    total_gigs: number;
    open_gigs: number;
    pending_applicants: number;
    accepted_workers: number;
}

interface Props {
    stats: Stats;
    recentApplications: GigApplication[];
    myGigs: Gig[];
}

export default function Dashboard({ stats, recentApplications, myGigs }: Props) {
    const statCards = [
        { label: 'Total Lowongan', value: stats.total_gigs, accent: 'text-stone-900' },
        { label: 'Lowongan Aktif', value: stats.open_gigs, accent: 'text-emerald-700' },
        { label: 'Pelamar Menunggu', value: stats.pending_applicants, accent: 'text-amber-700' },
        { label: 'Kandidat Diterima', value: stats.accepted_workers, accent: 'text-indigo-700' },
    ];

    return (
        <AppLayout title="Dashboard Pemberi Gig">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-800">
                        Interface Pemberi Side Gig
                    </span>
                    <h1 className="mt-2 text-2xl font-semibold text-stone-900 sm:text-3xl">Dashboard Perekrutan</h1>
                    <p className="mt-1 text-sm text-stone-600">
                        Kelola lowongan sambilan dan review pelamar yang masuk.
                    </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                    <Link
                        href="/employer/gigs"
                        className="inline-flex min-h-11 items-center rounded-xl border border-stone-300 bg-white px-4 text-sm font-medium text-stone-800 hover:bg-stone-50"
                    >
                        Semua Lowongan
                    </Link>
                    <Link
                        href="/employer/gigs/create"
                        className="inline-flex min-h-11 items-center rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white hover:bg-indigo-700"
                    >
                        + Pasang Lowongan Baru
                    </Link>
                </div>
            </div>

            <section aria-label="Ringkasan statistik" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {statCards.map((card) => (
                    <div key={card.label} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
                        <p className="text-xs font-medium text-stone-500">{card.label}</p>
                        <p className={`mt-2 text-3xl font-semibold ${card.accent}`}>{card.value}</p>
                    </div>
                ))}
            </section>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
                <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-semibold text-stone-900">Pelamar Terbaru</h2>
                        <Link href="/employer/gigs" className="text-xs font-medium text-indigo-700 hover:underline">
                            Kelola semua
                        </Link>
                    </div>

                    {recentApplications.length > 0 ? (
                        <ul className="mt-4 divide-y divide-stone-100">
                            {recentApplications.map((app) => {
                                const badge = applicationStatusMeta[app.status];
                                return (
                                    <li key={app.id} className="py-3.5 first:pt-0 last:pb-0">
                                        <div className="flex items-start justify-between gap-3">
                                            <div>
                                                <p className="text-sm font-semibold text-stone-900">
                                                    {app.seeker?.name ?? 'Pelamar'}
                                                </p>
                                                <p className="text-xs text-stone-500">
                                                    Melamar ke{' '}
                                                    {app.gig ? (
                                                        <Link
                                                            href={`/employer/gigs/${app.gig.id}`}
                                                            className="font-medium text-indigo-700 hover:underline"
                                                        >
                                                            {app.gig.title}
                                                        </Link>
                                                    ) : (
                                                        'Lowongan'
                                                    )}
                                                </p>
                                                <p className="mt-1 line-clamp-2 text-xs text-stone-600">
                                                    {app.cover_note}
                                                </p>
                                            </div>
                                            <span
                                                className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${badge.className}`}
                                            >
                                                {badge.label}
                                            </span>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    ) : (
                        <p className="mt-4 text-sm text-stone-500">
                            Belum ada pelamar yang masuk. Pastikan status lowonganmu sudah Open.
                        </p>
                    )}
                </section>

                <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-semibold text-stone-900">Lowongan Terakhir</h2>
                        <Link href="/employer/gigs" className="text-xs font-medium text-indigo-700 hover:underline">
                            Lihat semua
                        </Link>
                    </div>

                    {myGigs.length > 0 ? (
                        <ul className="mt-4 divide-y divide-stone-100">
                            {myGigs.map((gig) => {
                                const badge = gigStatusMeta[gig.status];
                                return (
                                    <li key={gig.id} className="py-3.5 first:pt-0 last:pb-0">
                                        <div className="flex items-start justify-between gap-3">
                                            <div>
                                                <Link
                                                    href={`/employer/gigs/${gig.id}`}
                                                    className="text-sm font-semibold text-stone-900 hover:text-indigo-700"
                                                >
                                                    {gig.title}
                                                </Link>
                                                <p className="mt-0.5 text-xs text-stone-500">
                                                    {formatBudget(gig.budget_min, gig.budget_max, gig.pay_type)} •{' '}
                                                    {gig.applications_count ?? 0} pelamar
                                                </p>
                                            </div>
                                            <span
                                                className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${badge.className}`}
                                            >
                                                {badge.label}
                                            </span>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    ) : (
                        <div className="mt-4 space-y-3 text-sm text-stone-500">
                            <p>Kamu belum memasang lowongan sambilan apa pun.</p>
                            <Link
                                href="/employer/gigs/create"
                                className="inline-flex rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
                            >
                                Buat Lowongan Pertama
                            </Link>
                        </div>
                    )}
                </section>
            </div>
        </AppLayout>
    );
}
