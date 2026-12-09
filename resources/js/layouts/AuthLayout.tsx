import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import type { ReactNode } from 'react';

import { SambilanMark } from '@/components/landing/LandingIllustrations';
import { Alert, AlertDescription } from '@/components/ui/alert';
import type { SharedProps } from '@/types';

import authWorkerImg from '../../images/auth/auth-3d-worker.png';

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
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#f1f2f6] px-4 py-8 text-slate-950 sm:px-6 lg:py-10">
            <Head title={`${title} — Sambilan`} />

            {notice && (
                <div className="mb-5 w-full max-w-[960px]">
                    <Alert variant="soft" role="status" aria-live="polite">
                        <CheckCircle2 />
                        <AlertDescription>{notice}</AlertDescription>
                    </Alert>
                </div>
            )}

            <div className="relative w-full max-w-[960px] overflow-hidden rounded-[28px] bg-white p-4 shadow-[0_24px_64px_-20px_rgb(15_23_42_/_0.12)] sm:p-6 lg:p-7">
                {/* Subtle ambient lavender glow in top-right corner like the reference */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-20 size-72 rounded-full bg-[#c4b5fd]/45 blur-3xl"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-24 -left-20 size-64 rounded-full bg-[#bfdbfe]/35 blur-3xl"
                />

                <div className="relative z-10 grid items-stretch gap-6 lg:min-h-[580px] lg:grid-cols-12 lg:gap-8">
                    {/* Left inset rounded cobalt-blue card */}
                    <aside className="hidden flex-col justify-between overflow-hidden rounded-[36px] bg-gradient-to-b from-[#5E6FFF] to-[#6374FF] px-8 pt-10 pb-6 text-white lg:col-span-5 lg:flex">
                        <div className="space-y-3.5">
                            <h2 className="text-[28px] leading-[1.18] font-bold tracking-[-0.025em] text-white">
                                {heading}
                            </h2>
                            <p className="max-w-[270px] text-[13px] leading-relaxed text-white/85">{subheading}</p>
                        </div>

                        <div className="-mx-2 mt-6 flex items-end justify-center">
                            <img
                                src={authWorkerImg}
                                alt="Ilustrasi pekerja kreatif Sambilan"
                                className="w-full max-w-[320px] select-none object-contain"
                            />
                        </div>
                    </aside>

                    {/* Right centered clean white form column */}
                    <div className="flex flex-col justify-between px-3 py-4 sm:px-6 lg:col-span-7 lg:px-8 lg:py-4">
                        <div className="flex justify-end">
                            <Link
                                href="/"
                                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                            >
                                <ArrowLeft className="size-3.5" />
                                <span>Beranda</span>
                            </Link>
                        </div>

                        <div className="mx-auto my-auto w-full max-w-[390px] py-6">
                            <Link
                                href="/"
                                className="mx-auto mb-5 flex w-fit items-center gap-2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#5F70FF]"
                            >
                                <SambilanMark className="size-7 text-[#5F70FF]" />
                                <span className="text-lg font-bold tracking-[-0.02em] text-[#5F70FF]">Sambilan</span>
                            </Link>

                            {children}
                        </div>

                        <div className="h-4" aria-hidden="true" />
                    </div>
                </div>
            </div>
        </div>
    );
}
