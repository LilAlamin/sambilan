import { Link } from '@inertiajs/react';

import AppLayout from '@/layouts/AppLayout';
import { formatBudget, type Gig, gigStatusMeta, workTypeLabels } from '@/types';

interface Props {
    gigs: Gig[];
    filters: {
        status: string;
    };
}

export default function Index({ gigs, filters }: Props) {
    const tabs = [
        { value: '', label: 'Semua' },
        { value: 'open', label: 'Dibuka' },
        { value: 'draft', label: 'Draft' },
        { value: 'closed', label: 'Ditutup' },
    ];

    return (
        <AppLayout title="Kelola Lowongan">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <h1 className="text-2xl font-semibold text-stone-900 sm:text-3xl">Lowongan Saya</h1>
                    <p className="mt-1 text-sm text-stone-600">
                        Atur status lowongan dan tinjau daftar pelamar per pekerjaan.
                    </p>
                </div>

                <Link
                    href="/employer/gigs/create"
                    className="inline-flex min-h-11 items-center rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                    + Pasang Lowongan Baru
                </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
                {tabs.map((tab) => {
                    const active = filters.status === tab.value;
                    const href = tab.value ? `/employer/gigs?status=${tab.value}` : '/employer/gigs';

                    return (
                        <Link
                            key={tab.label}
                            href={href}
                            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                                active
                                    ? 'border-indigo-600 bg-indigo-600 text-white'
                                    : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-50'
                            }`}
                        >
                            {tab.label}
                        </Link>
                    );
                })}
            </div>

            {gigs.length > 0 ? (
                <div className="mt-6 space-y-4">
                    {gigs.map((gig) => {
                        const badge = gigStatusMeta[gig.status];

                        return (
                            <article
                                key={gig.id}
                                className="flex flex-col justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:p-6"
                            >
                                <div className="space-y-1.5">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span
                                            className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${badge.className}`}
                                        >
                                            {badge.label}
                                        </span>
                                        <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-700">
                                            {gig.category?.name ?? 'Umum'}
                                        </span>
                                        <span className="text-xs text-stone-500">{workTypeLabels[gig.work_type]}</span>
                                    </div>

                                    <h2 className="text-lg font-semibold text-stone-900">
                                        <Link href={`/employer/gigs/${gig.id}`} className="hover:text-indigo-700">
                                            {gig.title}
                                        </Link>
                                    </h2>

                                    <p className="text-sm font-medium text-indigo-700">
                                        {formatBudget(gig.budget_min, gig.budget_max, gig.pay_type)} •{' '}
                                        {gig.applications_count ?? 0} pelamar
                                    </p>
                                </div>

                                <div className="flex flex-wrap items-center gap-2">
                                    <Link
                                        href={`/employer/gigs/${gig.id}`}
                                        className="rounded-xl bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-100"
                                    >
                                        Lihat Pelamar ({gig.applications_count ?? 0})
                                    </Link>
                                    <Link
                                        href={`/employer/gigs/${gig.id}/edit`}
                                        className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
                                    >
                                        Edit
                                    </Link>
                                </div>
                            </article>
                        );
                    })}
                </div>
            ) : (
                <div className="mt-8 rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center">
                    <p className="text-base font-medium text-stone-800">Belum ada lowongan pada kategori status ini.</p>
                    <Link
                        href="/employer/gigs/create"
                        className="mt-4 inline-flex rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                    >
                        + Pasang Lowongan Baru
                    </Link>
                </div>
            )}
        </AppLayout>
    );
}
