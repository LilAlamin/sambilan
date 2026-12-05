import { Form } from '@inertiajs/react';

import AppLayout from '../../layouts/AppLayout';
import type { User } from '../../types';

interface Props {
    profile: User;
}

export default function Edit({ profile }: Props) {
    return (
        <AppLayout title="Profil Saya">
            <div className="mx-auto max-w-2xl rounded-2xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8">
                <h1 className="text-2xl font-semibold text-stone-900">Profil &amp; Keahlian</h1>
                <p className="mt-1 text-sm text-stone-600">
                    Data ini dilihat oleh Pemberi Gig saat kamu melamar, maupun oleh Pelamar saat kamu memasang
                    lowongan.
                </p>

                <Form action="/profile" method="patch" className="mt-6 space-y-5">
                    {({ errors, processing }) => (
                        <>
                            <div className="space-y-1.5">
                                <label htmlFor="name" className="block text-sm font-medium text-stone-800">
                                    Nama Lengkap / Nama Usaha <span aria-hidden="true">*</span>
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    autoComplete="name"
                                    required
                                    defaultValue={profile.name}
                                    aria-invalid={Boolean(errors.name)}
                                    className="min-h-12 w-full rounded-xl border border-stone-300 bg-white px-3.5 text-base text-stone-900 focus-visible:outline-2 focus-visible:outline-emerald-600"
                                />
                                {errors.name && <p className="text-sm text-rose-600">{errors.name}</p>}
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <div className="space-y-1.5">
                                    <label htmlFor="phone" className="block text-sm font-medium text-stone-800">
                                        No. WhatsApp / Telepon
                                    </label>
                                    <input
                                        id="phone"
                                        name="phone"
                                        type="tel"
                                        autoComplete="tel"
                                        defaultValue={profile.phone ?? ''}
                                        placeholder="0812xxxxxxxx"
                                        aria-invalid={Boolean(errors.phone)}
                                        className="min-h-12 w-full rounded-xl border border-stone-300 bg-white px-3.5 text-base text-stone-900 focus-visible:outline-2 focus-visible:outline-emerald-600"
                                    />
                                    {errors.phone && <p className="text-sm text-rose-600">{errors.phone}</p>}
                                </div>

                                <div className="space-y-1.5">
                                    <label htmlFor="location" className="block text-sm font-medium text-stone-800">
                                        Kota / Domisili
                                    </label>
                                    <input
                                        id="location"
                                        name="location"
                                        type="text"
                                        defaultValue={profile.location ?? ''}
                                        placeholder="Contoh: Bandung"
                                        aria-invalid={Boolean(errors.location)}
                                        className="min-h-12 w-full rounded-xl border border-stone-300 bg-white px-3.5 text-base text-stone-900 focus-visible:outline-2 focus-visible:outline-emerald-600"
                                    />
                                    {errors.location && <p className="text-sm text-rose-600">{errors.location}</p>}
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label htmlFor="skills" className="block text-sm font-medium text-stone-800">
                                    Keahlian / Pengalaman (pisahkan dengan koma)
                                </label>
                                <input
                                    id="skills"
                                    name="skills"
                                    type="text"
                                    defaultValue={profile.skills ?? ''}
                                    placeholder="Contoh: Barista, Event Crew, Canva, Excel"
                                    aria-invalid={Boolean(errors.skills)}
                                    className="min-h-12 w-full rounded-xl border border-stone-300 bg-white px-3.5 text-base text-stone-900 focus-visible:outline-2 focus-visible:outline-emerald-600"
                                />
                                {errors.skills && <p className="text-sm text-rose-600">{errors.skills}</p>}
                            </div>

                            <div className="space-y-1.5">
                                <label htmlFor="bio" className="block text-sm font-medium text-stone-800">
                                    Bio Singkat
                                </label>
                                <textarea
                                    id="bio"
                                    name="bio"
                                    rows={4}
                                    defaultValue={profile.bio ?? ''}
                                    placeholder="Ceritakan singkat tentang dirimu, usaha, atau ketersediaan waktumu..."
                                    aria-invalid={Boolean(errors.bio)}
                                    className="w-full rounded-xl border border-stone-300 bg-white p-3.5 text-base text-stone-900 focus-visible:outline-2 focus-visible:outline-emerald-600"
                                />
                                {errors.bio && <p className="text-sm text-rose-600">{errors.bio}</p>}
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="min-h-12 cursor-pointer rounded-xl bg-emerald-600 px-6 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
                            >
                                {processing ? 'Menyimpan...' : 'Simpan Profil'}
                            </button>
                        </>
                    )}
                </Form>
            </div>
        </AppLayout>
    );
}
