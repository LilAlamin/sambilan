import { Form, Link } from '@inertiajs/react';
import { useState } from 'react';

import AppLayout from '../../layouts/AppLayout';

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <AppLayout title="Daftar Akun">
            <div className="mx-auto max-w-md rounded-2xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8">
                <h1 className="text-2xl font-semibold text-stone-900">Buat Akun Sambilan</h1>
                <p className="mt-1.5 text-sm text-stone-600">
                    Pilih fokus awalmu — nanti kamu tetap bisa berpindah mode kapan saja.
                </p>

                <Form action="/register" method="post" className="mt-6 space-y-5">
                    {({ errors, processing }) => (
                        <>
                            <fieldset className="space-y-2">
                                <legend className="text-sm font-medium text-stone-800">
                                    Mode Awal Akun <span aria-hidden="true">*</span>
                                </legend>
                                <div className="grid gap-3 sm:grid-cols-2">
                                    <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-stone-200 bg-stone-50/70 p-3 hover:border-emerald-300">
                                        <input
                                            type="radio"
                                            name="active_mode"
                                            value="seeker"
                                            defaultChecked
                                            className="mt-1 accent-emerald-600"
                                        />
                                        <span>
                                            <span className="block text-sm font-semibold text-stone-900">
                                                Pencari Side Gig
                                            </span>
                                            <span className="block text-xs text-stone-500">
                                                Cari &amp; lamar pekerjaan
                                            </span>
                                        </span>
                                    </label>

                                    <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-stone-200 bg-stone-50/70 p-3 hover:border-indigo-300">
                                        <input
                                            type="radio"
                                            name="active_mode"
                                            value="employer"
                                            className="mt-1 accent-indigo-600"
                                        />
                                        <span>
                                            <span className="block text-sm font-semibold text-stone-900">
                                                Pemberi Side Gig
                                            </span>
                                            <span className="block text-xs text-stone-500">
                                                Pasang lowongan &amp; rekrut
                                            </span>
                                        </span>
                                    </label>
                                </div>
                                {errors.active_mode && <p className="text-sm text-rose-600">{errors.active_mode}</p>}
                            </fieldset>

                            <div className="space-y-1.5">
                                <label htmlFor="name" className="block text-sm font-medium text-stone-800">
                                    Nama Lengkap <span aria-hidden="true">*</span>
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    autoComplete="name"
                                    required
                                    enterKeyHint="next"
                                    aria-invalid={Boolean(errors.name)}
                                    className="min-h-12 w-full rounded-xl border border-stone-300 bg-white px-3.5 text-base text-stone-900 focus-visible:outline-2 focus-visible:outline-emerald-600"
                                />
                                {errors.name && <p className="text-sm text-rose-600">{errors.name}</p>}
                            </div>

                            <div className="space-y-1.5">
                                <label htmlFor="email" className="block text-sm font-medium text-stone-800">
                                    Email <span aria-hidden="true">*</span>
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="username"
                                    spellCheck={false}
                                    required
                                    enterKeyHint="next"
                                    aria-invalid={Boolean(errors.email)}
                                    className="min-h-12 w-full rounded-xl border border-stone-300 bg-white px-3.5 text-base text-stone-900 focus-visible:outline-2 focus-visible:outline-emerald-600"
                                />
                                {errors.email && <p className="text-sm text-rose-600">{errors.email}</p>}
                            </div>

                            <div className="space-y-1.5">
                                <div className="flex items-center justify-between">
                                    <label htmlFor="password" className="block text-sm font-medium text-stone-800">
                                        Kata Sandi <span aria-hidden="true">*</span>
                                    </label>
                                    <button
                                        type="button"
                                        aria-pressed={showPassword}
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        className="cursor-pointer text-xs font-medium text-emerald-700 hover:underline"
                                    >
                                        {showPassword ? 'Sembunyikan' : 'Tampilkan'}
                                    </button>
                                </div>
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    autoComplete="new-password"
                                    minLength={8}
                                    required
                                    enterKeyHint="done"
                                    aria-describedby="password-help"
                                    aria-invalid={Boolean(errors.password)}
                                    className="min-h-12 w-full rounded-xl border border-stone-300 bg-white px-3.5 text-base text-stone-900 focus-visible:outline-2 focus-visible:outline-emerald-600"
                                />
                                <p id="password-help" className="text-xs text-stone-500">
                                    Minimal 8 karakter.
                                </p>
                                {errors.password && <p className="text-sm text-rose-600">{errors.password}</p>}
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="min-h-12 w-full cursor-pointer rounded-xl bg-emerald-600 px-4 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
                            >
                                {processing ? 'Mendaftarkan...' : 'Buat Akun'}
                            </button>
                        </>
                    )}
                </Form>

                <p className="mt-5 text-center text-sm text-stone-600">
                    Sudah punya akun?{' '}
                    <Link href="/login" className="font-semibold text-emerald-700 hover:underline">
                        Masuk di sini
                    </Link>
                </p>
            </div>
        </AppLayout>
    );
}
