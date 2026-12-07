import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, Briefcase, CheckCircle2, Compass } from 'lucide-react';
import type { ReactNode } from 'react';

import ThemeToggle from '@/components/ThemeToggle';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import type { SharedProps } from '@/types';

interface AuthLayoutProps {
    title: string;
    heading: string;
    subheading: string;
    children: ReactNode;
}

export default function AuthLayout({ title, heading, subheading, children }: AuthLayoutProps) {
    const page = usePage<SharedProps>();
    const flashToast = typeof page.flash?.toast === 'string' ? page.flash.toast : null;
    const statusMessage = typeof page.props.status === 'string' ? page.props.status : null;
    const notice = flashToast ?? statusMessage;

    return (
        <div className="flex min-h-screen flex-col bg-background text-foreground transition-colors duration-200">
            <Head title={`${title} — Sambilan`} />

            <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 pt-5 sm:px-6">
                <Button asChild variant="ghost" size="sm" className="-ml-2">
                    <Link href="/">
                        <ArrowLeft className="size-4" />
                        <span>Kembali ke Beranda</span>
                    </Link>
                </Button>
                <ThemeToggle showLabel />
            </header>

            <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-8 sm:px-6">
                {notice && (
                    <div className="mb-5">
                        <Alert variant="soft" role="status" aria-live="polite">
                            <CheckCircle2 />
                            <AlertDescription>{notice}</AlertDescription>
                        </Alert>
                    </div>
                )}

                <div className="overflow-hidden rounded-3xl bg-card shadow-panel ring-1 ring-border/70">
                    <div className="grid lg:grid-cols-12">
                        <aside className="hidden flex-col justify-between border-r border-border/70 bg-surface p-8 text-foreground lg:col-span-5 lg:flex">
                            <Link
                                href="/"
                                className="inline-flex w-fit items-center gap-2.5 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                                <span className="inline-flex size-8 items-center justify-center rounded-full bg-brand text-sm font-bold text-brand-foreground shadow-xs">
                                    S
                                </span>
                                <span className="text-base font-bold tracking-[-0.02em] text-foreground">Sambilan</span>
                            </Link>

                            <div className="my-auto py-8">
                                <div className="rounded-2xl bg-brand p-6 text-brand-foreground shadow-panel">
                                    <h2 className="text-2xl leading-tight font-bold tracking-[-0.03em]">{heading}</h2>
                                    <p className="mt-3 text-sm leading-relaxed text-brand-foreground/85">
                                        {subheading}
                                    </p>
                                </div>

                                <div className="mt-3 grid grid-cols-2 gap-3">
                                    <div className="rounded-2xl bg-soft p-4 text-soft-foreground ring-1 ring-border/40">
                                        <p className="flex items-center gap-1.5 text-xs font-bold">
                                            <Compass className="size-3.5" />
                                            Pencari Gig
                                        </p>
                                        <p className="mt-1 text-[11px] leading-snug opacity-85">
                                            Lamar pekerjaan lokal &amp; remote
                                        </p>
                                    </div>
                                    <div className="rounded-2xl bg-highlight p-4 text-highlight-foreground ring-1 ring-border/40">
                                        <p className="flex items-center gap-1.5 text-xs font-bold">
                                            <Briefcase className="size-3.5" />
                                            Pemberi Gig
                                        </p>
                                        <p className="mt-1 text-[11px] leading-snug opacity-90">
                                            Pasang lowongan &amp; rekrut cepat
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <p className="text-xs text-muted-foreground">
                                Satu akun untuk mencari maupun membuka pekerjaan sambilan.
                            </p>
                        </aside>

                        <div className="flex flex-col justify-center bg-card px-6 py-8 sm:px-10 sm:py-10 lg:col-span-7">
                            <div className="mx-auto w-full max-w-md">
                                <Link href="/" className="mb-6 inline-flex items-center gap-2.5 lg:hidden">
                                    <span className="inline-flex size-8 items-center justify-center rounded-full bg-brand text-sm font-bold text-brand-foreground">
                                        S
                                    </span>
                                    <span className="text-base font-bold tracking-[-0.02em] text-foreground">
                                        Sambilan
                                    </span>
                                </Link>

                                {children}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
