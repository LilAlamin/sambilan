import { Form, Link } from '@inertiajs/react';
import { Briefcase, Compass, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import AuthLayout from '@/layouts/AuthLayout';
import { cn } from '@/lib/utils';
import type { UserMode } from '@/types';

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [activeMode, setActiveMode] = useState<UserMode>('seeker');

    return (
        <AuthLayout
            title="Daftar Akun"
            heading="Mulai perjalanan kerja sambilan fleksibelmu"
            subheading="Satu akun untuk melamar pekerjaan lokal maupun merekrut bantuan cepat."
        >
            <div className="text-center">
                <h1 className="text-[26px] font-bold tracking-[-0.025em] text-slate-950">Buat Akun</h1>
                <p className="mt-1 text-xs text-slate-400">Lengkapi data singkat untuk mulai menggunakan Sambilan</p>
            </div>

            <Form action="/register" method="post" className="mt-6 space-y-3.5">
                {({ errors, processing }) => (
                    <>
                        <fieldset className="space-y-1.5">
                            <legend className="sr-only">Pilih Mode Awal</legend>
                            <input type="hidden" name="active_mode" value={activeMode} />
                            <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#f3f4f6] p-1">
                                <button
                                    type="button"
                                    onClick={() => setActiveMode('seeker')}
                                    aria-pressed={activeMode === 'seeker'}
                                    className={cn(
                                        'inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-all',
                                        activeMode === 'seeker'
                                            ? 'bg-white text-slate-950 shadow-xs'
                                            : 'text-slate-500 hover:text-slate-800',
                                    )}
                                >
                                    <Compass className="size-3.5 text-[#5F70FF]" />
                                    <span>Pencari Sambilan</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setActiveMode('employer')}
                                    aria-pressed={activeMode === 'employer'}
                                    className={cn(
                                        'inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-all',
                                        activeMode === 'employer'
                                            ? 'bg-white text-slate-950 shadow-xs'
                                            : 'text-slate-500 hover:text-slate-800',
                                    )}
                                >
                                    <Briefcase className="size-3.5 text-[#5F70FF]" />
                                    <span>Pemberi Sambilan</span>
                                </button>
                            </div>
                            {errors.active_mode && (
                                <p className="text-xs font-medium text-destructive">{errors.active_mode}</p>
                            )}
                        </fieldset>

                        <div className="space-y-1">
                            <label htmlFor="name" className="sr-only">
                                Nama Lengkap
                            </label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                autoComplete="name"
                                required
                                enterKeyHint="next"
                                placeholder="Nama Lengkap"
                                aria-invalid={Boolean(errors.name)}
                                className="h-12 w-full rounded-xl border border-transparent bg-[#f3f4f6] px-4 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-[#5F70FF] focus:bg-white focus:ring-2 focus:ring-[#5F70FF]/15 aria-invalid:border-destructive"
                            />
                            {errors.name && <p className="pt-1 text-xs font-medium text-destructive">{errors.name}</p>}
                        </div>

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
                                className="h-12 w-full rounded-xl border border-transparent bg-[#f3f4f6] px-4 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-[#5F70FF] focus:bg-white focus:ring-2 focus:ring-[#5F70FF]/15 aria-invalid:border-destructive"
                            />
                            {errors.email && (
                                <p className="pt-1 text-xs font-medium text-destructive">{errors.email}</p>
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
                                    autoComplete="new-password"
                                    minLength={8}
                                    required
                                    enterKeyHint="done"
                                    placeholder="Kata Sandi (minimal 8 karakter)"
                                    aria-invalid={Boolean(errors.password)}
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
                                <p className="pt-1 text-xs font-medium text-destructive">{errors.password}</p>
                            )}
                        </div>

                        <Button
                            type="submit"
                            size="lg"
                            disabled={processing}
                            className="mt-2 h-12 w-full rounded-xl bg-[#5F70FF] text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgb(95_112_255_/_0.5)] hover:bg-[#4D5EEF]"
                        >
                            {processing ? 'Mendaftarkan...' : 'Daftar Sekarang'}
                        </Button>
                    </>
                )}
            </Form>

            <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
                <span className="h-px flex-1 bg-slate-200" />
                <span>atau</span>
                <span className="h-px flex-1 bg-slate-200" />
            </div>

            <p className="text-center text-xs text-slate-500">
                Sudah punya akun?{' '}
                <Link href="/login" className="font-semibold text-[#5F70FF] underline-offset-4 hover:underline">
                    Masuk di sini
                </Link>
            </p>
        </AuthLayout>
    );
}
