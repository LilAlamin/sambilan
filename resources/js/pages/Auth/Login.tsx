import { Form, Link } from '@inertiajs/react';
import { useState } from 'react';

import AppLayout from '../../layouts/AppLayout';

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <AppLayout title="Masuk">
            <div className="mx-auto max-w-md rounded-2xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8">
                <h1 className="text-2xl font-semibold text-stone-900">Masuk ke Sambilan</h1>
                <p className="mt-1.5 text-sm text-stone-600">Gunakan satu akun untuk mencari atau memasang side gig.</p>

                <Form action="/login" method="post" className="mt-6 space-y-5">
                    {({ errors, processing }) => (
                        <>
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
                                    aria-describedby={errors.email ? 'email-error' : undefined}
                                    className="min-h-12 w-full rounded-xl border border-stone-300 bg-white px-3.5 text-base text-stone-900 focus-visible:outline-2 focus-visible:outline-emerald-600"
                                />
                                {errors.email && (
                                    <p id="email-error" className="text-sm text-rose-600">
                                        {errors.email}
                                    </p>
                                )}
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
                                    autoComplete="current-password"
                                    required
                                    enterKeyHint="done"
                                    aria-invalid={Boolean(errors.password)}
                                    className="min-h-12 w-full rounded-xl border border-stone-300 bg-white px-3.5 text-base text-stone-900 focus-visible:outline-2 focus-visible:outline-emerald-600"
                                />
                                {errors.password && <p className="text-sm text-rose-600">{errors.password}</p>}
                            </div>

                            <label className="flex cursor-pointer items-center gap-2.5 text-sm text-stone-700">
                                <input
                                    type="checkbox"
                                    name="remember"
                                    value="true"
                                    className="size-4 accent-emerald-600"
                                />
                                <span>Ingat saya di perangkat ini</span>
                            </label>

                            <button
                                type="submit"
                                disabled={processing}
                                className="min-h-12 w-full cursor-pointer rounded-xl bg-emerald-600 px-4 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
                            >
                                {processing ? 'Memproses...' : 'Masuk'}
                            </button>
                        </>
                    )}
                </Form>

                <div className="mt-6 rounded-xl bg-stone-50 p-3.5 text-xs text-stone-600">
                    <p className="font-semibold text-stone-800">Akun Demo Lokal:</p>
                    <p className="mt-1">Pencari Gig: seeker@sambilan.id / password</p>
                    <p>Pemberi Gig: employer@sambilan.id / password</p>
                </div>

                <p className="mt-5 text-center text-sm text-stone-600">
                    Belum punya akun?{' '}
                    <Link href="/register" className="font-semibold text-emerald-700 hover:underline">
                        Daftar sekarang
                    </Link>
                </p>
            </div>
        </AppLayout>
    );
}
