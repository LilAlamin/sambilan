import { Form, Link } from '@inertiajs/react';

import AppLayout from '../../layouts/AppLayout';
import { applicationStatusMeta, formatBudget, formatIDR, type GigApplication } from '../../types';

interface Props {
    applications: GigApplication[];
}

export default function Index({ applications }: Props) {
    return (
        <AppLayout title="Lamaran Saya">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <h1 className="text-2xl font-semibold text-stone-900 sm:text-3xl">Lamaran Saya</h1>
                    <p className="mt-1 text-sm text-stone-600">
                        Pantau progres setiap lamaran side gig yang sudah kamu kirim.
                    </p>
                </div>
                <Link
                    href="/gigs"
                    className="inline-flex min-h-11 items-center rounded-xl bg-emerald-600 px-4 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                    Cari Side Gig Lain
                </Link>
            </div>

            {applications.length > 0 ? (
                <div className="mt-6 space-y-4">
                    {applications.map((app) => {
                        const badge = applicationStatusMeta[app.status];

                        return (
                            <article
                                key={app.id}
                                className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6"
                            >
                                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                                    <div className="space-y-1.5">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span
                                                className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${badge.className}`}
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

                                    {app.status === 'pending' && (
                                        <Form action={`/applications/${app.id}`} method="delete">
                                            {({ processing }) => (
                                                <button
                                                    type="submit"
                                                    disabled={processing}
                                                    className="cursor-pointer rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-700 hover:bg-rose-100 disabled:opacity-60"
                                                >
                                                    {processing ? 'Membatalkan...' : 'Batalkan Lamaran'}
                                                </button>
                                            )}
                                        </Form>
                                    )}
                                </div>

                                <div className="mt-4 rounded-xl bg-stone-50 p-3.5 text-sm text-stone-700">
                                    <p className="text-xs font-medium text-stone-500">Catatan Lamaran:</p>
                                    <p className="mt-1 whitespace-pre-line">{app.cover_note}</p>
                                    {app.proposed_pay && (
                                        <p className="mt-2 text-xs font-medium text-emerald-700">
                                            Tawaran bayaranmu: {formatIDR(app.proposed_pay)}
                                        </p>
                                    )}
                                </div>
                            </article>
                        );
                    })}
                </div>
            ) : (
                <div className="mt-8 rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center">
                    <p className="text-base font-medium text-stone-800">Kamu belum mengirim lamaran.</p>
                    <p className="mt-1 text-sm text-stone-500">
                        Mulai jelajahi lowongan side gig lokal dan remote yang cocok untukmu.
                    </p>
                    <Link
                        href="/gigs"
                        className="mt-4 inline-flex rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                    >
                        Jelajahi Side Gig
                    </Link>
                </div>
            )}
        </AppLayout>
    );
}
