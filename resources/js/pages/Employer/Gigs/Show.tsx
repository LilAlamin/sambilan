import { Form, Link } from '@inertiajs/react';
import { useState } from 'react';

import ApplicationProgress from '@/components/ApplicationProgress';
import AppLayout from '@/layouts/AppLayout';
import {
    applicationStatusMeta,
    formatBudget,
    formatIDR,
    type Gig,
    type GigApplication,
    gigStatusMeta,
    workTypeLabels,
} from '@/types';

interface Props {
    gig: Gig;
}

function ApplicantCard({ app }: { app: GigApplication }) {
    const [interviewFormOpen, setInterviewFormOpen] = useState(false);
    const appBadge = applicationStatusMeta[app.status];
    const seeker = app.seeker;

    return (
        <article className="space-y-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-semibold text-stone-900">{seeker?.name ?? 'Pelamar'}</h3>
                        <span
                            className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${appBadge.className}`}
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
                            <span className="font-medium text-stone-800">Keahlian:</span> {seeker.skills}
                        </p>
                    )}
                </div>

                <div className="flex flex-wrap gap-2">
                    <Form action={`/applications/${app.id}/chat`} method="post">
                        {({ processing }) => (
                            <button
                                type="submit"
                                disabled={processing}
                                className="cursor-pointer rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-800 transition hover:bg-indigo-100 disabled:opacity-50"
                            >
                                {processing ? 'Membuka...' : 'Chat Pelamar'}
                            </button>
                        )}
                    </Form>

                    <Form action={`/employer/applications/${app.id}`} method="patch">
                        {({ processing }) => (
                            <>
                                <input type="hidden" name="status" value="shortlisted" />
                                <button
                                    type="submit"
                                    disabled={processing || app.status === 'shortlisted'}
                                    className="cursor-pointer rounded-xl border border-sky-200 bg-sky-50 px-3.5 py-2 text-xs font-semibold text-sky-800 transition hover:bg-sky-100 disabled:cursor-default disabled:opacity-50"
                                >
                                    Shortlist
                                </button>
                            </>
                        )}
                    </Form>

                    <button
                        type="button"
                        aria-expanded={interviewFormOpen}
                        onClick={() => setInterviewFormOpen((prev) => !prev)}
                        className="cursor-pointer rounded-xl border border-violet-200 bg-violet-50 px-3.5 py-2 text-xs font-semibold text-violet-800 transition hover:bg-violet-100"
                    >
                        {interviewFormOpen ? 'Tutup Form Interview' : 'Undang Interview'}
                    </button>

                    <Form action={`/employer/applications/${app.id}`} method="patch">
                        {({ processing }) => (
                            <>
                                <input type="hidden" name="status" value="accepted" />
                                <button
                                    type="submit"
                                    disabled={processing || app.status === 'accepted'}
                                    className="cursor-pointer rounded-xl border border-emerald-200 bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-default disabled:opacity-50"
                                >
                                    Terima
                                </button>
                            </>
                        )}
                    </Form>

                    <Form action={`/employer/applications/${app.id}`} method="patch">
                        {({ processing }) => (
                            <>
                                <input type="hidden" name="status" value="rejected" />
                                <button
                                    type="submit"
                                    disabled={processing || app.status === 'rejected'}
                                    className="cursor-pointer rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 disabled:cursor-default disabled:opacity-50"
                                >
                                    Tolak
                                </button>
                            </>
                        )}
                    </Form>
                </div>
            </div>

            <div className="rounded-xl border border-stone-100 bg-stone-50/70 p-4">
                <ApplicationProgress application={app} compact />
            </div>

            {interviewFormOpen && (
                <Form
                    action={`/employer/applications/${app.id}`}
                    method="patch"
                    onSuccess={() => setInterviewFormOpen(false)}
                    className="space-y-4 rounded-xl border border-violet-200 bg-violet-50/60 p-4"
                >
                    {({ errors, processing }) => (
                        <>
                            <input type="hidden" name="status" value="interview" />
                            <div>
                                <h4 className="text-sm font-semibold text-violet-950">
                                    Jadwalkan Interview untuk {seeker?.name ?? 'Pelamar'}
                                </h4>
                                <p className="text-xs text-violet-700">
                                    Info ini akan langsung muncul di progress lamaran pelamar.
                                </p>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2">
                                <div className="space-y-1">
                                    <label
                                        htmlFor={`interview-schedule-${app.id}`}
                                        className="block text-xs font-medium text-violet-900"
                                    >
                                        Jadwal Interview
                                    </label>
                                    <input
                                        id={`interview-schedule-${app.id}`}
                                        name="interview_schedule"
                                        type="text"
                                        defaultValue={app.interview_schedule ?? ''}
                                        placeholder="Contoh: Minggu, 7 Des • 14:00 WIB"
                                        className="min-h-11 w-full rounded-xl border border-violet-200 bg-white px-3 text-sm text-stone-900 focus-visible:outline-2 focus-visible:outline-violet-600"
                                    />
                                    {errors.interview_schedule && (
                                        <p className="text-xs text-rose-600">{errors.interview_schedule}</p>
                                    )}
                                </div>

                                <div className="space-y-1">
                                    <label
                                        htmlFor={`interview-location-${app.id}`}
                                        className="block text-xs font-medium text-violet-900"
                                    >
                                        Lokasi / Link Google Meet
                                    </label>
                                    <input
                                        id={`interview-location-${app.id}`}
                                        name="interview_location"
                                        type="text"
                                        defaultValue={app.interview_location ?? ''}
                                        placeholder="Contoh: meet.google.com/xxx atau alamat kedai"
                                        className="min-h-11 w-full rounded-xl border border-violet-200 bg-white px-3 text-sm text-stone-900 focus-visible:outline-2 focus-visible:outline-violet-600"
                                    />
                                    {errors.interview_location && (
                                        <p className="text-xs text-rose-600">{errors.interview_location}</p>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label
                                    htmlFor={`employer-note-${app.id}`}
                                    className="block text-xs font-medium text-violet-900"
                                >
                                    Catatan untuk Pelamar (opsional)
                                </label>
                                <textarea
                                    id={`employer-note-${app.id}`}
                                    name="employer_note"
                                    rows={2}
                                    defaultValue={app.employer_note ?? ''}
                                    placeholder="Contoh: Siapkan portofolio singkat atau datang 10 menit lebih awal."
                                    className="w-full rounded-xl border border-violet-200 bg-white p-3 text-sm text-stone-900 focus-visible:outline-2 focus-visible:outline-violet-600"
                                />
                                {errors.employer_note && (
                                    <p className="text-xs text-rose-600">{errors.employer_note}</p>
                                )}
                            </div>

                            <div className="flex flex-wrap gap-2">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="min-h-10 cursor-pointer rounded-xl bg-violet-600 px-4 text-xs font-semibold text-white hover:bg-violet-700 disabled:opacity-60"
                                >
                                    {processing ? 'Menyimpan...' : 'Kirim Undangan Interview'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setInterviewFormOpen(false)}
                                    className="min-h-10 cursor-pointer rounded-xl border border-stone-300 bg-white px-4 text-xs font-medium text-stone-700 hover:bg-stone-50"
                                >
                                    Batal
                                </button>
                            </div>
                        </>
                    )}
                </Form>
            )}

            <div className="rounded-xl bg-stone-50 p-3.5 text-sm text-stone-700">
                <p className="text-xs font-medium text-stone-500">Pesan Lamaran:</p>
                <p className="mt-1 whitespace-pre-line">{app.cover_note}</p>
                {app.proposed_pay && (
                    <p className="mt-2 text-xs font-medium text-indigo-700">
                        Tawaran bayaran pelamar: {formatIDR(app.proposed_pay)}
                    </p>
                )}
            </div>

            {seeker?.bio && <p className="text-xs text-stone-500">Bio pelamar: {seeker.bio}</p>}
        </article>
    );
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
                        {applications.map((app) => (
                            <ApplicantCard key={app.id} app={app} />
                        ))}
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
