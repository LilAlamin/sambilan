import { Form, Link } from '@inertiajs/react';
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import AuthLayout from '@/layouts/AuthLayout';

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const [remember, setRemember] = useState(false);

    return (
        <AuthLayout
            title="Masuk"
            heading="Kelola kerja sambilan lebih mudah & cepat"
            subheading="Pantau lamaran, chat real-time, dan rekrut pekerja sambilan dalam satu dashboard."
        >
            <div className="text-center">
                <h1 className="text-[26px] font-bold tracking-[-0.025em] text-slate-950">Selamat Datang</h1>
                <p className="mt-1 text-xs text-slate-400">Silakan masuk ke akun Sambilan kamu</p>
            </div>

            <Form action="/login" method="post" className="mt-7 space-y-4">
                {({ errors, processing }) => (
                    <>
                        <div className="space-y-1">
                            <label htmlFor="email" className="sr-only">
                                Email
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="username"
                                spellCheck={false}
                                required
                                enterKeyHint="next"
                                placeholder="Email"
                                aria-invalid={Boolean(errors.email)}
                                aria-describedby={errors.email ? 'email-error' : undefined}
                                className="h-12 w-full rounded-xl border border-transparent bg-[#f3f4f6] px-4 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-[#5F70FF] focus:bg-white focus:ring-2 focus:ring-[#5F70FF]/15 aria-invalid:border-destructive"
                            />
                            {errors.email && (
                                <p id="email-error" className="pt-1 text-xs font-medium text-destructive">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        <div className="space-y-1">
                            <label htmlFor="password" className="sr-only">
                                Kata Sandi
                            </label>
                            <div className="relative flex items-center">
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    autoComplete="current-password"
                                    required
                                    enterKeyHint="done"
                                    placeholder="Kata Sandi"
                                    aria-invalid={Boolean(errors.password)}
                                    aria-describedby={errors.password ? 'password-error' : undefined}
                                    className="h-12 w-full rounded-xl border border-transparent bg-[#f3f4f6] pr-11 pl-4 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-[#5F70FF] focus:bg-white focus:ring-2 focus:ring-[#5F70FF]/15 aria-invalid:border-destructive"
                                />
                                <button
                                    type="button"
                                    aria-pressed={showPassword}
                                    aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    className="absolute right-2.5 grid size-8 cursor-pointer place-content-center rounded-lg text-slate-400 transition-colors hover:text-slate-700"
                                >
                                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                                </button>
                            </div>
                            {errors.password && (
                                <p id="password-error" className="pt-1 text-xs font-medium text-destructive">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        <div className="flex items-center justify-between pt-0.5">
                            <div className="flex items-center gap-2">
                                <Checkbox
                                    id="remember"
                                    checked={remember}
                                    onCheckedChange={(checked) => setRemember(checked === true)}
                                    className="data-[state=checked]:border-[#5F70FF] data-[state=checked]:bg-[#5F70FF]"
                                />
                                {remember && <input type="hidden" name="remember" value="true" />}
                                <label htmlFor="remember" className="cursor-pointer text-xs text-slate-500">
                                    Ingat saya
                                </label>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            size="lg"
                            disabled={processing}
                            className="mt-2 h-12 w-full rounded-xl bg-[#5F70FF] text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgb(95_112_255_/_0.5)] hover:bg-[#4D5EEF]"
                        >
                            {processing ? 'Memproses...' : 'Masuk'}
                        </Button>
                    </>
                )}
            </Form>

            <div className="my-6 flex items-center gap-3 text-xs text-slate-400">
                <span className="h-px flex-1 bg-slate-200" />
                <span>atau</span>
                <span className="h-px flex-1 bg-slate-200" />
            </div>

            <p className="text-center text-xs text-slate-500">
                Belum punya akun?{' '}
                <Link href="/register" className="font-semibold text-[#5F70FF] underline-offset-4 hover:underline">
                    Daftar sekarang
                </Link>
            </p>
        </AuthLayout>
    );
}
