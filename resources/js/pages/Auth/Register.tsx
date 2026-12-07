import { Form, Link } from '@inertiajs/react';
import { ArrowRight, Briefcase, Compass, Eye, EyeOff, KeyRound, Mail, User as UserIcon } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input, InputGroup } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import AuthLayout from '@/layouts/AuthLayout';
import { cn } from '@/lib/utils';
import type { UserMode } from '@/types';

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [activeMode, setActiveMode] = useState<UserMode>('seeker');

    return (
        <AuthLayout
            title="Daftar Akun"
            heading="Mulai mencari atau membuka side gig hari ini."
            subheading="Pilih mode awal sesuai kebutuhanmu — kamu bebas berpindah mode kapan saja setelah masuk."
        >
            <div>
                <h1 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">Buat Akun</h1>
                <p className="mt-1.5 text-sm text-muted-foreground">
                    Sudah punya akun?{' '}
                    <Link href="/login" className="font-semibold text-primary underline-offset-4 hover:underline">
                        Masuk di sini
                    </Link>
                </p>
            </div>

            <Form action="/register" method="post" className="mt-7 space-y-5">
                {({ errors, processing }) => (
                    <>
                        <fieldset className="space-y-2.5">
                            <legend className="text-sm font-medium text-foreground">
                                Mode Awal Akun <span aria-hidden="true">*</span>
                            </legend>
                            <input type="hidden" name="active_mode" value={activeMode} />
                            <RadioGroup
                                value={activeMode}
                                onValueChange={(val) => setActiveMode(val as UserMode)}
                                className="grid gap-3 sm:grid-cols-2"
                            >
                                <label
                                    htmlFor="mode-seeker"
                                    className={cn(
                                        'flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition-colors',
                                        activeMode === 'seeker'
                                            ? 'border-primary bg-soft/35 ring-1 ring-primary/30'
                                            : 'border-border bg-surface hover:bg-accent/50',
                                    )}
                                >
                                    <RadioGroupItem id="mode-seeker" value="seeker" className="mt-0.5" />
                                    <span className="space-y-0.5">
                                        <span className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                                            <Compass className="size-3.5 text-primary" />
                                            Pencari Gig
                                        </span>
                                        <span className="block text-xs text-muted-foreground">
                                            Cari &amp; lamar pekerjaan
                                        </span>
                                    </span>
                                </label>

                                <label
                                    htmlFor="mode-employer"
                                    className={cn(
                                        'flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition-colors',
                                        activeMode === 'employer'
                                            ? 'border-highlight bg-highlight/10 ring-1 ring-highlight/30'
                                            : 'border-border bg-surface hover:bg-accent/50',
                                    )}
                                >
                                    <RadioGroupItem id="mode-employer" value="employer" className="mt-0.5" />
                                    <span className="space-y-0.5">
                                        <span className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                                            <Briefcase className="size-3.5 text-highlight" />
                                            Pemberi Gig
                                        </span>
                                        <span className="block text-xs text-muted-foreground">
                                            Pasang lowongan &amp; rekrut
                                        </span>
                                    </span>
                                </label>
                            </RadioGroup>
                            {errors.active_mode && (
                                <p className="text-xs font-medium text-destructive">{errors.active_mode}</p>
                            )}
                        </fieldset>

                        <div className="space-y-2">
                            <Label htmlFor="name">
                                Nama Lengkap <span aria-hidden="true">*</span>
                            </Label>
                            <InputGroup start={<UserIcon />}>
                                <Input
                                    id="name"
                                    name="name"
                                    type="text"
                                    autoComplete="name"
                                    required
                                    enterKeyHint="next"
                                    placeholder="Masukkan nama lengkap atau nama usaha"
                                    aria-invalid={Boolean(errors.name)}
                                    className="h-11"
                                />
                            </InputGroup>
                            {errors.name && <p className="text-xs font-medium text-destructive">{errors.name}</p>}
                        </div>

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
                                    className="h-11"
                                />
                            </InputGroup>
                            {errors.email && <p className="text-xs font-medium text-destructive">{errors.email}</p>}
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
                                    autoComplete="new-password"
                                    minLength={8}
                                    required
                                    enterKeyHint="done"
                                    placeholder="Buat kata sandi (minimal 8 karakter)"
                                    aria-describedby="password-help"
                                    aria-invalid={Boolean(errors.password)}
                                    className="h-11"
                                />
                            </InputGroup>
                            <p id="password-help" className="text-xs text-muted-foreground">
                                Minimal 8 karakter.
                            </p>
                            {errors.password && (
                                <p className="text-xs font-medium text-destructive">{errors.password}</p>
                            )}
                        </div>

                        <Button type="submit" size="lg" disabled={processing} className="w-full">
                            <span>{processing ? 'Mendaftarkan...' : 'Buat Akun'}</span>
                            <ArrowRight className="size-4" />
                        </Button>
                    </>
                )}
            </Form>
        </AuthLayout>
    );
}
