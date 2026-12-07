import { Form, Link } from '@inertiajs/react';
import { ArrowRight, Eye, EyeOff, KeyRound, Mail } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input, InputGroup } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/AuthLayout';

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const [remember, setRemember] = useState(false);

    return (
        <AuthLayout
            title="Masuk"
            heading="Kerja sambilan fleksibel dalam satu akun."
            subheading="Pantau lamaran, balas chat real-time, dan kelola lowongan tanpa perlu ganti akun."
        >
            <div>
                <h1 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">Masuk</h1>
                <p className="mt-1.5 text-sm text-muted-foreground">
                    Belum punya akun?{' '}
                    <Link href="/register" className="font-semibold text-primary underline-offset-4 hover:underline">
                        Daftar sekarang
                    </Link>
                </p>
            </div>

            <Form action="/login" method="post" className="mt-7 space-y-5">
                {({ errors, processing }) => (
                    <>
                        <div className="space-y-2">
                            <Label htmlFor="email">
                                Email <span aria-hidden="true">*</span>
                            </Label>
                            <InputGroup start={<Mail />}>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="username"
                                    spellCheck={false}
                                    required
                                    enterKeyHint="next"
                                    placeholder="Masukkan alamat email"
                                    aria-invalid={Boolean(errors.email)}
                                    aria-describedby={errors.email ? 'email-error' : undefined}
                                    className="h-11"
                                />
                            </InputGroup>
                            {errors.email && (
                                <p id="email-error" className="text-xs font-medium text-destructive">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">
                                Kata Sandi <span aria-hidden="true">*</span>
                            </Label>
                            <InputGroup
                                start={<KeyRound />}
                                end={
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon-sm"
                                        aria-pressed={showPassword}
                                        aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                                        onClick={() => setShowPassword((prev) => !prev)}
                                    >
                                        {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                                    </Button>
                                }
                            >
                                <Input
                                    id="password"
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    autoComplete="current-password"
                                    required
                                    enterKeyHint="done"
                                    placeholder="Masukkan kata sandi"
                                    aria-invalid={Boolean(errors.password)}
                                    aria-describedby={errors.password ? 'password-error' : undefined}
                                    className="h-11"
                                />
                            </InputGroup>
                            {errors.password && (
                                <p id="password-error" className="text-xs font-medium text-destructive">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        <div className="flex items-center gap-2.5">
                            <Checkbox
                                id="remember"
                                checked={remember}
                                onCheckedChange={(checked) => setRemember(checked === true)}
                            />
                            {remember && <input type="hidden" name="remember" value="true" />}
                            <Label htmlFor="remember" className="cursor-pointer font-normal text-muted-foreground">
                                Ingat saya di perangkat ini
                            </Label>
                        </div>

                        <Button type="submit" size="lg" disabled={processing} className="w-full">
                            <span>{processing ? 'Memproses...' : 'Masuk'}</span>
                            <ArrowRight className="size-4" />
                        </Button>
                    </>
                )}
            </Form>
        </AuthLayout>
    );
}
