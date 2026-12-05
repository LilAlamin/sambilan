import { Form, Link } from '@inertiajs/react';

import AppLayout from '@/layouts/AppLayout';
import { applicationStatusMeta, formatBudget, formatIDR, type Gig, gigStatusMeta, workTypeLabels } from '@/types';

interface Props {
    gig: Gig;
}

export default function Show({ gig }: Props) {
    const statusBadge = gigStatusMeta[gig.status];
    const applications = gig.applications ?? [];

    return (
        <AppLayout title={`Kelola: ${gig.title}`}>
            <div className="mb-5">
                <Link href="/employer/gigs" className="text-sm font-medium text-indigo-700 hover:underline">
                    ← Kembali ke daftar lowongan saya
                </Link>
            </div>

            <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                        <div className="flex flex-wrap items-center gap-2">
                            <span
                                className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusBadge.className}`}
                            >
                                {statusBadge.label}
                            </span>
                            <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-700">
                                {gig.category?.name ?? 'Umum'}
                            </span>
                            <span className="text-xs text-stone-500">{workTypeLabels[gig.work_type]}</span>
                        </div>

                        <h1 className="mt-3 text-2xl font-semibold text-stone-900 sm:text-3xl">{gig.title}</h1>
                        <p className="mt-1.5 text-base font-semibold text-indigo-700">
                            {formatBudget(gig.budget_min, gig.budget_max, gig.pay_type)} • Kuota {gig.slots} orang
                        </p>
                        {gig.location && <p className="mt-1 text-sm text-stone-600">{gig.location}</p>}
                        {gig.schedule_note && <p className="text-sm text-stone-500">Jadwal: {gig.schedule_note}</p>}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <Link
                            href={`/gigs/${gig.id}`}
                            className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
                        >
                            Pratinjau Publik
                        </Link>
                        <Link
                            href={`/employer/gigs/${gig.id}/edit`}
                            className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                        >
                            Edit Lowongan
                        </Link>
                        <Form action={`/employer/gigs/${gig.id}`} method="delete">
                            {({ processing }) => (
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="cursor-pointer rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-medium text-rose-700 hover:bg-rose-100 disabled:opacity-60"
                                >
                                    {processing ? 'Menghapus...' : 'Hapus'}
                                </button>
                            )}
                        </Form>
                    </div>
                </div>

                <p className="mt-5 whitespace-pre-line border-t border-stone-100 pt-5 text-sm leading-relaxed text-stone-700">
                    {gig.description}
                </p>
            </section>

            <section className="mt-8">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-stone-900">Pelamar Masuk ({applications.length})</h2>
                </div>

                {applications.length > 0 ? (
                    <div className="mt-4 space-y-4">
                        {applications.map((app) => {
                            const appBadge = applicationStatusMeta[app.status];
                            const seeker = app.seeker;

                            return (
                                <article
                                    key={app.id}
                                    className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6"
                                >
                                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                                        <div className="space-y-1">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h3 className="text-lg font-semibold text-stone-900">
                                                    {seeker?.name ?? 'Pelamar'}
                                                </h3>
                                                <span
                                                    className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${appBadge.className}`}
                                                >
                                                    {appBadge.label}
                                                </span>
                                            </div>

                                            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-stone-600">
                                                {seeker?.location && <span>Kota: {seeker.location}</span>}
                                                {seeker?.phone && <span>Kontak: {seeker.phone}</span>}
                                                {seeker?.email && <span>Email: {seeker.email}</span>}
                                            </div>

                                            {seeker?.skills && (
                                                <p className="text-xs text-stone-600">
                                                    <span className="font-medium text-stone-800">Keahlian:</span>{' '}
                                                    {seeker.skills}
                                                </p>
                                            )}
                                        </div>

                                        <div className="flex flex-wrap gap-2">
                                            {[
                                                {
                                                    status: 'shortlisted',
                                                    label: 'Shortlist',
                                                    cls: 'border-sky-200 bg-sky-50 text-sky-800 hover:bg-sky-100',
                                                },
                                                {
                                                    status: 'accepted',
                                                    label: 'Terima',
                                                    cls: 'border-emerald-200 bg-emerald-600 text-white hover:bg-emerald-700',
                                                },
                                                {
                                                    status: 'rejected',
                                                    label: 'Tolak',
                                                    cls: 'border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100',
                                                },
                                            ].map((btn) => (
                                                <Form
                                                    key={btn.status}
                                                    action={`/employer/applications/${app.id}`}
                                                    method="patch"
                                                >
                                                    {({ processing }) => (
                                                        <>
                                                            <input type="hidden" name="status" value={btn.status} />
                                                            <button
                                                                type="submit"
                                                                disabled={processing || app.status === btn.status}
                                                                className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition disabled:cursor-default disabled:opacity-50 ${btn.cls}`}
                                                            >
                                                                {btn.label}
                                                            </button>
                                                        </>
                                                    )}
                                                </Form>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="mt-4 rounded-xl bg-stone-50 p-3.5 text-sm text-stone-700">
                                        <p className="text-xs font-medium text-stone-500">Pesan Lamaran:</p>
                                        <p className="mt-1 whitespace-pre-line">{app.cover_note}</p>
                                        {app.proposed_pay && (
                                            <p className="mt-2 text-xs font-medium text-indigo-700">
                                                Tawaran bayaran pelamar: {formatIDR(app.proposed_pay)}
                                            </p>
                                        )}
                                    </div>

                                    {seeker?.bio && (
                                        <p className="mt-3 text-xs text-stone-500">Bio pelamar: {seeker.bio}</p>
                                    )}
                                </article>
                            );
                        })}
                    </div>
                ) : (
                    <div className="mt-4 rounded-2xl border border-dashed border-stone-300 bg-white p-8 text-center text-sm text-stone-600">
                        Belum ada pelamar untuk lowongan ini.
                    </div>
                )}
            </section>
        </AppLayout>
    );
}
