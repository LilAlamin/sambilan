import { Form, Link, usePage } from '@inertiajs/react';

import ApplicationProgress from '../../components/ApplicationProgress';
import AppLayout from '../../layouts/AppLayout';
import {
    applicationStatusMeta,
    formatBudget,
    formatIDR,
    type Gig,
    type GigApplication,
    gigStatusMeta,
    type SharedProps,
    workTypeLabels,
} from '../../types';

interface Props {
    gig: Gig;
    myApplication: GigApplication | null;
}

export default function Show({ gig, myApplication }: Props) {
    const { auth } = usePage<SharedProps>().props;
    const user = auth?.user ?? null;
    const isOwner = user?.id === gig.employer_id;
    const statusBadge = gigStatusMeta[gig.status];

    return (
        <AppLayout title={gig.title}>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <Link href="/gigs" className="text-sm font-medium text-emerald-700 hover:underline">
                    ← Kembali ke daftar side gig
                </Link>
                {myApplication && (
                    <Link
                        href="/applications"
                        className="text-sm font-medium text-stone-600 hover:text-emerald-700 hover:underline"
                    >
                        Buka semua lamaran saya →
                    </Link>
                )}
            </div>

            {user && !isOwner && myApplication && (
                <section className="mb-6 rounded-2xl border border-stone-200 bg-white p-6 shadow-xs">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <h2 className="text-lg font-semibold text-stone-900">Status Lamaranmu di Lowongan Ini</h2>
                            <p className="text-xs text-stone-500">
                                Pantau tahapan seleksi dari terkirim, interview, hingga hasil akhir.
                            </p>
                        </div>
                        <span
                            className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                                applicationStatusMeta[myApplication.status].className
                            }`}
                        >
                            {applicationStatusMeta[myApplication.status].label}
                        </span>
                    </div>

                    <ApplicationProgress application={myApplication} />
                </section>
            )}

            <div className="grid gap-8 lg:grid-cols-3">
                <article className="space-y-6 rounded-2xl border border-stone-200 bg-white p-6 shadow-xs lg:col-span-2 sm:p-8">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700">
                            {gig.category?.name ?? 'Umum'}
                        </span>
                        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
                            {workTypeLabels[gig.work_type]}
                        </span>
                        <span className={`rounded-full border px-3 py-1 text-xs font-medium ${statusBadge.className}`}>
                            {statusBadge.label}
                        </span>
                    </div>

                    <div>
                        <h1 className="text-2xl font-semibold text-stone-900 sm:text-3xl">{gig.title}</h1>
                        <p className="mt-2 text-xl font-semibold text-emerald-700">
                            {formatBudget(gig.budget_min, gig.budget_max, gig.pay_type)}
                        </p>
                    </div>

                    <dl className="grid gap-4 rounded-xl bg-stone-50 p-4 text-sm sm:grid-cols-3">
                        <div>
                            <dt className="text-xs text-stone-500">Lokasi</dt>
                            <dd className="mt-0.5 font-medium text-stone-900">
                                {gig.location ?? 'Remote (di mana saja)'}
                            </dd>
                        </div>
                        <div>
                            <dt className="text-xs text-stone-500">Jadwal / Tenggat</dt>
                            <dd className="mt-0.5 font-medium text-stone-900">
                                {gig.schedule_note ?? 'Fleksibel / sesuai kesepakatan'}
                            </dd>
                        </div>
                        <div>
                            <dt className="text-xs text-stone-500">Kuota &amp; Pelamar</dt>
                            <dd className="mt-0.5 font-medium text-stone-900">
                                {gig.slots} orang • {gig.applications_count ?? 0} pelamar
                            </dd>
                        </div>
                    </dl>

                    <div>
                        <h2 className="text-base font-semibold text-stone-900">Deskripsi Pekerjaan</h2>
                        <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-stone-700">
                            {gig.description}
                        </p>
                    </div>

                    {gig.employer && (
                        <div className="border-t border-stone-200 pt-5">
                            <h2 className="text-sm font-semibold text-stone-900">Tentang Pemberi Gig</h2>
                            <p className="mt-1 text-sm font-medium text-stone-800">{gig.employer.name}</p>
                            {gig.employer.location && <p className="text-xs text-stone-500">{gig.employer.location}</p>}
                            {gig.employer.bio && <p className="mt-2 text-sm text-stone-600">{gig.employer.bio}</p>}
                        </div>
                    )}
                </article>

                <aside className="space-y-4">
                    <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs">
                        {!user && (
                            <div className="space-y-4">
                                <h2 className="text-lg font-semibold text-stone-900">Tertarik dengan gig ini?</h2>
                                <p className="text-sm text-stone-600">
                                    Masuk atau daftar akun Sambilan untuk langsung mengirim lamaran singkat.
                                </p>
                                <div className="flex flex-col gap-2.5">
                                    <Link
                                        href="/login"
                                        className="inline-flex min-h-11 items-center justify-center rounded-xl bg-emerald-600 px-4 text-sm font-semibold text-white hover:bg-emerald-700"
                                    >
                                        Masuk untuk Melamar
                                    </Link>
                                    <Link
                                        href="/register"
                                        className="inline-flex min-h-11 items-center justify-center rounded-xl border border-stone-300 px-4 text-sm font-medium text-stone-800 hover:bg-stone-50"
                                    >
                                        Daftar Akun Baru
                                    </Link>
                                </div>
                            </div>
                        )}

                        {user && isOwner && (
                            <div className="space-y-4">
                                <h2 className="text-lg font-semibold text-stone-900">Ini Lowonganmu</h2>
                                <p className="text-sm text-stone-600">
                                    Kelola detail lowongan atau tinjau kandidat yang sudah melamar dari dashboard
                                    Pemberi Gig.
                                </p>
                                <Link
                                    href={`/employer/gigs/${gig.id}`}
                                    className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white hover:bg-indigo-700"
                                >
                                    Kelola &amp; Lihat Pelamar
                                </Link>
                            </div>
                        )}

                        {user && !isOwner && myApplication && (
                            <div className="space-y-4">
                                <h2 className="text-lg font-semibold text-stone-900">Ringkasan Lamaranmu</h2>

                                <div className="rounded-xl bg-stone-50 p-3.5 text-sm text-stone-700">
                                    <p className="text-xs font-medium text-stone-500">Pesan yang kamu kirim:</p>
                                    <p className="mt-1 whitespace-pre-line">{myApplication.cover_note}</p>
                                    {myApplication.proposed_pay && (
                                        <p className="mt-2 text-xs font-medium text-emerald-700">
                                            Tawaran bayaran: {formatIDR(myApplication.proposed_pay)}
                                        </p>
                                    )}
                                </div>

                                <div className="flex flex-col gap-2">
                                    <Form action={`/applications/${myApplication.id}/chat`} method="post">
                                        {({ processing }) => (
                                            <button
                                                type="submit"
                                                disabled={processing}
                                                className="min-h-11 w-full cursor-pointer rounded-xl bg-emerald-600 px-4 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
                                            >
                                                {processing ? 'Membuka Chat...' : 'Chat Pemberi Gig'}
                                            </button>
                                        )}
                                    </Form>

                                    <Link
                                        href="/applications"
                                        className="inline-flex min-h-11 items-center justify-center rounded-xl bg-stone-900 px-4 text-sm font-semibold text-white hover:bg-emerald-700"
                                    >
                                        Lihat Semua Progress Lamaran
                                    </Link>

                                    {myApplication.status === 'pending' && (
                                        <Form action={`/applications/${myApplication.id}`} method="delete">
                                            {({ processing }) => (
                                                <button
                                                    type="submit"
                                                    disabled={processing}
                                                    className="min-h-11 w-full cursor-pointer rounded-xl border border-rose-200 bg-rose-50 px-4 text-sm font-medium text-rose-700 hover:bg-rose-100 disabled:opacity-60"
                                                >
                                                    {processing ? 'Membatalkan...' : 'Batalkan Lamaran'}
                                                </button>
                                            )}
                                        </Form>
                                    )}
                                </div>
                            </div>
                        )}

                        {user && !isOwner && !myApplication && gig.status !== 'open' && (
                            <div className="space-y-2">
                                <h2 className="text-lg font-semibold text-stone-900">Lowongan Ditutup</h2>
                                <p className="text-sm text-stone-600">
                                    Lowongan ini saat ini sedang tidak menerima lamaran baru.
                                </p>
                            </div>
                        )}

                        {user && !isOwner && !myApplication && gig.status === 'open' && (
                            <Form action={`/gigs/${gig.id}/applications`} method="post" className="space-y-4">
                                {({ errors, processing }) => (
                                    <>
                                        <div>
                                            <h2 className="text-lg font-semibold text-stone-900">Lamar Side Gig Ini</h2>
                                            <p className="mt-1 text-xs text-stone-600">
                                                Profilmu ({user.name}) akan otomatis dilampirkan ke pemberi gig.
                                            </p>
                                        </div>

                                        <div className="space-y-1.5">
                                            <label
                                                htmlFor="cover_note"
                                                className="block text-sm font-medium text-stone-800"
                                            >
                                                Pesan Lamaran <span aria-hidden="true">*</span>
                                            </label>
                                            <textarea
                                                id="cover_note"
                                                name="cover_note"
                                                rows={4}
                                                required
                                                minLength={10}
                                                maxLength={2000}
                                                placeholder="Halo, saya siap bekerja di jadwal tersebut dan punya pengalaman di..."
                                                aria-invalid={Boolean(errors.cover_note)}
                                                className="w-full rounded-xl border border-stone-300 bg-white p-3 text-base text-stone-900 focus-visible:outline-2 focus-visible:outline-emerald-600"
                                            />
                                            {errors.cover_note && (
                                                <p className="text-sm text-rose-600">{errors.cover_note}</p>
                                            )}
                                        </div>

                                        <div className="space-y-1.5">
                                            <label
                                                htmlFor="proposed_pay"
                                                className="block text-sm font-medium text-stone-800"
                                            >
                                                Tawaran Bayaran (IDR, opsional)
                                            </label>
                                            <input
                                                id="proposed_pay"
                                                name="proposed_pay"
                                                type="number"
                                                min={1000}
                                                step={5000}
                                                placeholder={String(gig.budget_min)}
                                                aria-invalid={Boolean(errors.proposed_pay)}
                                                className="min-h-12 w-full rounded-xl border border-stone-300 bg-white px-3.5 text-base text-stone-900 focus-visible:outline-2 focus-visible:outline-emerald-600"
                                            />
                                            <p className="text-xs text-stone-500">
                                                Kisaran lowongan:{' '}
                                                {formatBudget(gig.budget_min, gig.budget_max, gig.pay_type)}
                                            </p>
                                            {errors.proposed_pay && (
                                                <p className="text-sm text-rose-600">{errors.proposed_pay}</p>
                                            )}
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="min-h-12 w-full cursor-pointer rounded-xl bg-emerald-600 px-4 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
                                        >
                                            {processing ? 'Mengirim Lamaran...' : 'Kirim Lamaran Sekarang'}
                                        </button>
                                    </>
                                )}
                            </Form>
                        )}
                    </div>
                </aside>
            </div>
        </AppLayout>
    );
}
