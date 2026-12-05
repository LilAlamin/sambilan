import { Form, Link } from '@inertiajs/react';
import { useState } from 'react';

import ApplicationProgress from '../../components/ApplicationProgress';
import AppLayout from '../../layouts/AppLayout';
import {
    type ApplicationStatus,
    applicationStatusMeta,
    formatBudget,
    formatIDR,
    type GigApplication,
} from '../../types';

interface Props {
    applications: GigApplication[];
}

export default function Index({ applications }: Props) {
    const [activeFilter, setActiveFilter] = useState<'all' | ApplicationStatus>('all');

    const counts: Record<'all' | ApplicationStatus, number> = {
        all: applications.length,
        pending: applications.filter((a) => a.status === 'pending').length,
        shortlisted: applications.filter((a) => a.status === 'shortlisted').length,
        interview: applications.filter((a) => a.status === 'interview').length,
        accepted: applications.filter((a) => a.status === 'accepted').length,
        rejected: applications.filter((a) => a.status === 'rejected').length,
    };

    const filtered = activeFilter === 'all' ? applications : applications.filter((app) => app.status === activeFilter);

    const tabs: { key: 'all' | ApplicationStatus; label: string }[] = [
        { key: 'all', label: 'Semua' },
        { key: 'pending', label: 'Menunggu' },
        { key: 'shortlisted', label: 'Shortlist' },
        { key: 'interview', label: 'Interview' },
        { key: 'accepted', label: 'Diterima' },
        { key: 'rejected', label: 'Belum Lolos' },
    ];

    return (
        <AppLayout title="Lamaran Saya">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <h1 className="text-2xl font-semibold text-stone-900 sm:text-3xl">Progress Lamaran Saya</h1>
                    <p className="mt-1 text-sm text-stone-600">
                        Cek tahapan seleksi, jadwal interview, dan status penerimaan setiap side gig.
                    </p>
                </div>
                <Link
                    href="/gigs"
                    className="inline-flex min-h-11 items-center rounded-xl bg-emerald-600 px-4 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                    Cari Side Gig Lain
                </Link>
            </div>

            {applications.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                    {tabs.map((tab) => {
                        const active = activeFilter === tab.key;
                        return (
                            <button
                                key={tab.key}
                                type="button"
                                onClick={() => setActiveFilter(tab.key)}
                                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                                    active
                                        ? 'border-emerald-600 bg-emerald-600 text-white'
                                        : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-50'
                                }`}
                            >
                                {tab.label} ({counts[tab.key]})
                            </button>
                        );
                    })}
                </div>
            )}

            {filtered.length > 0 ? (
                <div className="mt-6 space-y-5">
                    {filtered.map((app) => {
                        const badge = applicationStatusMeta[app.status];

                        return (
                            <article
                                key={app.id}
                                className="space-y-5 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6"
                            >
                                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                                    <div className="space-y-1.5">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span
                                                className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badge.className}`}
                                            >
                                                {badge.label}
                                            </span>
                                            {app.gig?.category && (
                                                <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-700">
                                                    {app.gig.category.name}
                                                </span>
                                            )}
                                        </div>

                                        <h2 className="text-lg font-semibold text-stone-900">
                                            {app.gig ? (
                                                <Link href={`/gigs/${app.gig.id}`} className="hover:text-emerald-700">
                                                    {app.gig.title}
                                                </Link>
                                            ) : (
                                                'Lowongan tidak tersedia'
                                            )}
                                        </h2>

                                        {app.gig && (
                                            <p className="text-sm font-medium text-emerald-700">
                                                {formatBudget(app.gig.budget_min, app.gig.budget_max, app.gig.pay_type)}{' '}
                                                • {app.gig.employer?.name ?? 'Pemberi Gig'}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2">
                                        <Form action={`/applications/${app.id}/chat`} method="post">
                                            {({ processing }) => (
                                                <button
                                                    type="submit"
                                                    disabled={processing}
                                                    className="cursor-pointer rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
                                                >
                                                    {processing ? 'Membuka...' : 'Chat Pemberi Gig'}
                                                </button>
                                            )}
                                        </Form>

                                        {app.gig && (
                                            <Link
                                                href={`/gigs/${app.gig.id}`}
                                                className="rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-medium text-stone-700 hover:bg-stone-50"
                                            >
                                                Detail Lowongan
                                            </Link>
                                        )}

                                        {app.status === 'pending' && (
                                            <Form action={`/applications/${app.id}`} method="delete">
                                                {({ processing }) => (
                                                    <button
                                                        type="submit"
                                                        disabled={processing}
                                                        className="cursor-pointer rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-700 hover:bg-rose-100 disabled:opacity-60"
                                                    >
                                                        {processing ? 'Membatalkan...' : 'Batalkan'}
                                                    </button>
                                                )}
                                            </Form>
                                        )}
                                    </div>
                                </div>

                                <div className="rounded-xl border border-stone-100 bg-stone-50/70 p-4">
                                    <ApplicationProgress application={app} />
                                </div>

                                <details className="rounded-xl border border-stone-200/80 bg-white px-4 py-3 text-sm text-stone-700">
                                    <summary className="cursor-pointer text-xs font-semibold text-stone-600 hover:text-stone-900">
                                        Lihat catatan lamaran yang kamu kirim
                                    </summary>
                                    <p className="mt-2 whitespace-pre-line text-sm text-stone-700">{app.cover_note}</p>
                                    {app.proposed_pay && (
                                        <p className="mt-2 text-xs font-medium text-emerald-700">
                                            Tawaran bayaranmu: {formatIDR(app.proposed_pay)}
                                        </p>
                                    )}
                                </details>
                            </article>
                        );
                    })}
                </div>
            ) : (
                <div className="mt-8 rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center">
                    <p className="text-base font-medium text-stone-800">
                        {applications.length === 0
                            ? 'Kamu belum mengirim lamaran.'
                            : 'Belum ada lamaran pada tahap ini.'}
                    </p>
                    <p className="mt-1 text-sm text-stone-500">
                        {applications.length === 0
                            ? 'Mulai jelajahi lowongan side gig lokal dan remote yang cocok untukmu.'
                            : 'Coba pilih tab tahap lainnya untuk melihat semua lamaranmu.'}
                    </p>
                    {applications.length === 0 && (
                        <Link
                            href="/gigs"
                            className="mt-4 inline-flex rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                        >
                            Jelajahi Side Gig
                        </Link>
                    )}
                </div>
            )}
        </AppLayout>
    );
}
