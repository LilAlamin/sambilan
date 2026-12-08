import { Head, Link, usePage } from '@inertiajs/react';
import { motion, MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { ArrowRight, Briefcase, CheckCircle2, Compass, MessageSquare, Search, Sparkles, Users } from 'lucide-react';
import { useEffect, useRef } from 'react';

import GigCard from '@/components/GigCard';
import {
    EmployerCardIllustration,
    HeroCrowdBackground,
    SambilanMark,
    SeekerCardIllustration,
    TrustAvatars,
} from '@/components/landing/LandingIllustrations';
import type { Category, Gig, SharedProps } from '@/types';

interface Props {
    featuredGigs: Gig[];
    categories: Category[];
    openGigsCount: number;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const heroStagger = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.16,
            delayChildren: 0.12,
        },
    },
};

const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.95, ease: EASE },
    },
};

export default function Welcome({ featuredGigs, categories, openGigsCount }: Props) {
    const page = usePage<SharedProps>();
    const user = page.props.auth?.user ?? null;
    const dashboardHref = user?.active_mode === 'employer' ? '/employer/dashboard' : '/gigs';
    const heroRef = useRef<HTMLElement>(null);

    useEffect(() => {
        if (typeof window === 'undefined') {
            return;
        }
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        const lenis = new Lenis({
            duration: 1.5,
            smoothWheel: true,
            anchors: true,
        });

        let frameId = 0;
        const raf = (time: number) => {
            lenis.raf(time);
            frameId = requestAnimationFrame(raf);
        };
        frameId = requestAnimationFrame(raf);

        return () => {
            cancelAnimationFrame(frameId);
            lenis.destroy();
        };
    }, []);

    return (
        <MotionConfig reducedMotion="user">
            <div className="min-h-screen bg-white text-slate-950 antialiased">
                <Head title="Sambilan — Cari & Pasang Side Gig Fleksibel" />

                {/* Studify-inspired Full-Bleed Sky Hero Section */}
                <section ref={heroRef} className="relative overflow-hidden bg-[#cbe7ee] pt-5">
                    <HeroCrowdBackground targetRef={heroRef} />

                    {/* Floating Pill Navbar */}
                    <motion.header
                        initial={{ opacity: 0, y: -18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, ease: EASE }}
                        className="relative z-20 mx-auto max-w-5xl px-4 sm:px-6"
                    >
                        <div className="flex items-center justify-between gap-4 rounded-full border border-white/80 bg-white/95 px-4 py-2.5 shadow-lg shadow-sky-900/10 backdrop-blur sm:px-5">
                            <Link
                                href="/"
                                className="flex items-center gap-2 text-base font-bold tracking-tight text-slate-950 sm:text-lg"
                            >
                                <SambilanMark className="size-7 text-slate-950" />
                                <span>Sambilan</span>
                            </Link>

                            <nav
                                aria-label="Navigasi landing page"
                                className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex"
                            >
                                <Link href="/" className="font-semibold text-slate-950">
                                    Beranda
                                </Link>
                                <Link href="/gigs" className="transition hover:text-slate-950">
                                    Cari Gig
                                </Link>
                                <a href="#dua-mode" className="transition hover:text-slate-950">
                                    Dua Mode
                                </a>
                                <a href="#cara-kerja" className="transition hover:text-slate-950">
                                    Cara Kerja
                                </a>
                                <a href="#lowongan" className="transition hover:text-slate-950">
                                    Lowongan
                                </a>
                            </nav>

                            <div className="flex items-center gap-2 sm:gap-3">
                                {user ? (
                                    <>
                                        <Link
                                            href="/chat"
                                            className="hidden rounded-full px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 sm:inline-flex"
                                        >
                                            Chat
                                        </Link>
                                        <Link
                                            href={dashboardHref}
                                            className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
                                        >
                                            <span>Buka Aplikasi</span>
                                            <ArrowRight className="size-3.5" />
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            href="/login"
                                            className="rounded-full px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:text-slate-950"
                                        >
                                            Masuk
                                        </Link>
                                        <Link
                                            href="/register"
                                            className="inline-flex items-center rounded-full bg-slate-950 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
                                        >
                                            Mulai Gratis
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </motion.header>

                    {/* Hero Copy — pb scales in vw to stay cleanly in the clear sky above the characters */}
                    <motion.div
                        variants={heroStagger}
                        initial="hidden"
                        animate="visible"
                        className="relative z-10 mx-auto max-w-4xl px-4 pt-8 pb-[52vw] text-center sm:px-6 sm:pt-10 sm:pb-[45vw] lg:pb-[43vw]"
                    >
                        <motion.div
                            variants={fadeUp}
                            className="inline-flex items-center gap-2.5 rounded-full border border-white/90 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-slate-800 shadow-xs backdrop-blur sm:text-sm"
                        >
                            <TrustAvatars />
                            <span>
                                Dipercaya 1.500+ Pengguna • <strong className="text-slate-950">{openGigsCount}</strong>{' '}
                                Gig Aktif
                            </span>
                        </motion.div>

                        <motion.h1
                            variants={fadeUp}
                            className="mx-auto mt-5 max-w-3xl text-3xl font-bold tracking-[-0.035em] text-slate-950 sm:text-5xl lg:text-6xl lg:leading-[1.06]"
                        >
                            Cari Sambilan. Tambah Penghasilan. Kerja Fleksibel.
                        </motion.h1>

                        <motion.p
                            variants={fadeUp}
                            className="mx-auto mt-3.5 max-w-xl text-sm font-medium leading-relaxed text-slate-700 sm:text-base"
                        >
                            Platform side gig lokal hingga remote untuk anak muda &amp; pemilik usaha. Satu akun untuk
                            melamar kerja sambilan maupun merekrut bantuan cepat.
                        </motion.p>

                        <motion.div variants={fadeUp} className="mt-6 flex flex-wrap items-center justify-center gap-3">
                            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                                <Link
                                    href="/gigs"
                                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-slate-950 px-7 text-sm font-semibold text-white shadow-md shadow-slate-950/20 transition hover:bg-slate-800"
                                >
                                    <span>Jelajahi Side Gig</span>
                                    <ArrowRight className="size-4" />
                                </Link>
                            </motion.div>
                            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                                <Link
                                    href={user ? '/employer/gigs/create' : '/register'}
                                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-slate-900/15 bg-white/90 px-6 text-sm font-semibold text-slate-900 shadow-xs backdrop-blur transition hover:bg-white"
                                >
                                    <span>Pasang Lowongan</span>
                                </Link>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                </section>

                {/* Quick Search & Category Discovery */}
                <motion.section
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.95, ease: EASE }}
                    className="mx-auto max-w-6xl px-4 py-12 sm:px-6"
                >
                    <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-5 sm:p-7">
                        <search>
                            <form
                                action="/gigs"
                                method="get"
                                className="flex flex-col gap-3 sm:flex-row sm:items-center"
                            >
                                <label htmlFor="landing-search" className="sr-only">
                                    Cari pekerjaan sambilan
                                </label>
                                <div className="relative flex-1">
                                    <Search
                                        className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-400"
                                        aria-hidden="true"
                                    />
                                    <input
                                        id="landing-search"
                                        name="q"
                                        type="search"
                                        spellCheck={false}
                                        enterKeyHint="search"
                                        placeholder="Cari barista weekend, kru event, desain Instagram, admin malam..."
                                        className="min-h-12 w-full rounded-full border border-slate-300 bg-white pr-4 pl-11 text-base text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-sky-600"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="inline-flex min-h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-slate-950 px-6 text-sm font-semibold text-white transition hover:bg-slate-800"
                                >
                                    <span>Cari Sekarang</span>
                                    <ArrowRight className="size-4" />
                                </button>
                            </form>
                        </search>

                        {categories.length > 0 && (
                            <div className="mt-4 flex flex-wrap items-center gap-2">
                                <span className="mr-1 text-xs font-semibold text-slate-500">Populer:</span>
                                {categories.map((cat) => (
                                    <Link
                                        key={cat.id}
                                        href={`/gigs?category=${encodeURIComponent(cat.slug)}`}
                                        className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-900"
                                    >
                                        {cat.name}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                </motion.section>

                {/* Dual Interface Showcase */}
                <section id="dua-mode" className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 26 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.9, ease: EASE }}
                        className="mx-auto max-w-2xl text-center"
                    >
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-900">
                            <Users className="size-3.5" />
                            Satu Akun, Dua Pengalaman
                        </span>
                        <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-slate-950 sm:text-4xl">
                            Dirancang untuk Pencari Gig &amp; Pemberi Gig
                        </h2>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                            Berpindah mode kapan saja dalam satu klik tanpa perlu membuat akun terpisah.
                        </p>
                    </motion.div>

                    <div className="mt-10 grid gap-6 md:grid-cols-2">
                        <motion.article
                            initial={{ opacity: 0, y: 36 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            whileHover={{ y: -4 }}
                            transition={{ duration: 0.95, ease: EASE }}
                            className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow hover:border-sky-300 hover:shadow-md sm:p-8"
                        >
                            <div>
                                <SeekerCardIllustration />
                                <div className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                                    <Compass className="size-3.5" />
                                    Mode Pencari Side Gig
                                </div>
                                <h3 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-slate-950">
                                    Pilih pekerjaan sesuai jadwal &amp; skill-mu
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                                    Mulai dari shift barista akhir pekan, kru pameran, hingga proyek desain &amp; admin
                                    remote. Pantau status lamaran dari terkirim, interview, hingga diterima.
                                </p>
                            </div>

                            <div className="mt-6 flex flex-wrap gap-3">
                                <Link
                                    href="/gigs"
                                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-slate-950 px-5 text-sm font-semibold text-white transition hover:bg-slate-800"
                                >
                                    <span>Cari Lowongan</span>
                                    <ArrowRight className="size-4" />
                                </Link>
                                <Link
                                    href="/register"
                                    className="inline-flex min-h-11 items-center rounded-full border border-slate-300 px-5 text-sm font-medium text-slate-800 transition hover:bg-slate-50"
                                >
                                    Daftar Gratis
                                </Link>
                            </div>
                        </motion.article>

                        <motion.article
                            initial={{ opacity: 0, y: 36 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            whileHover={{ y: -4 }}
                            transition={{ duration: 0.95, delay: 0.18, ease: EASE }}
                            className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow hover:border-indigo-300 hover:shadow-md sm:p-8"
                        >
                            <div>
                                <EmployerCardIllustration />
                                <div className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-800">
                                    <Briefcase className="size-3.5" />
                                    Mode Pemberi Side Gig
                                </div>
                                <h3 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-slate-950">
                                    Rekrut bantuan cepat tanpa proses berbelit
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                                    Pasang lowongan per jam, harian, atau borongan. Review kandidat, kirim undangan
                                    interview lengkap dengan jadwal, dan chat pelamar secara real-time.
                                </p>
                            </div>

                            <div className="mt-6 flex flex-wrap gap-3">
                                <Link
                                    href="/employer/gigs/create"
                                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-slate-950 px-5 text-sm font-semibold text-white transition hover:bg-slate-800"
                                >
                                    <span>Pasang Side Gig</span>
                                    <ArrowRight className="size-4" />
                                </Link>
                                <Link
                                    href="/register"
                                    className="inline-flex min-h-11 items-center rounded-full border border-slate-300 px-5 text-sm font-medium text-slate-800 transition hover:bg-slate-50"
                                >
                                    Mulai Rekrut
                                </Link>
                            </div>
                        </motion.article>
                    </div>
                </section>

                {/* How It Works */}
                <section id="cara-kerja" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 1.0, ease: EASE }}
                        className="rounded-3xl bg-slate-950 px-6 py-12 text-white sm:px-10 sm:py-14"
                    >
                        <div className="max-w-2xl">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-sky-300">
                                <Sparkles className="size-3.5" />
                                Alur Transparan &amp; Cepat
                            </span>
                            <h2 className="mt-3 text-2xl font-bold tracking-[-0.03em] sm:text-4xl">
                                Dari melamar sampai mulai kerja dalam 3 langkah
                            </h2>
                        </div>

                        <div className="mt-8 grid gap-5 md:grid-cols-3">
                            {[
                                {
                                    step: '01',
                                    title: 'Daftar & Lengkapi Profil',
                                    desc: 'Buat akun dalam 30 detik, tulis keahlian atau profil usahamu, dan bebas berpindah mode kapan saja.',
                                    icon: Users,
                                },
                                {
                                    step: '02',
                                    title: 'Lamar & Pantau Progress',
                                    desc: 'Kirim lamaran singkat atau pilih kandidat. Pantau status seleksi dari Shortlist, Interview, hingga Diterima.',
                                    icon: CheckCircle2,
                                },
                                {
                                    step: '03',
                                    title: 'Chat Real-Time & Eksekusi',
                                    desc: 'Koordinasikan jadwal shift atau brief proyek langsung lewat fitur chat real-time bawaan Sambilan.',
                                    icon: MessageSquare,
                                },
                            ].map((item, idx) => {
                                const Icon = item.icon;
                                return (
                                    <motion.div
                                        key={item.step}
                                        initial={{ opacity: 0, y: 26 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 0.3 }}
                                        transition={{ duration: 0.85, delay: idx * 0.16, ease: EASE }}
                                        className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-sky-400/40 hover:bg-white/10"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="inline-flex size-10 items-center justify-center rounded-xl bg-sky-400/15 text-sky-300">
                                                <Icon className="size-5" />
                                            </span>
                                            <span className="font-mono text-xs font-semibold text-slate-400">
                                                {item.step}
                                            </span>
                                        </div>
                                        <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
                                        <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.desc}</p>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>
                </section>

                {/* Featured Side Gigs */}
                <section id="lowongan" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.85, ease: EASE }}
                        className="flex flex-wrap items-end justify-between gap-4"
                    >
                        <div>
                            <h2 className="text-2xl font-bold tracking-[-0.03em] text-slate-950 sm:text-3xl">
                                Side Gig Terbaru Siap Dilamar
                            </h2>
                            <p className="mt-1 text-sm text-slate-600">
                                Gabungan pekerjaan lokal di lapangan dan proyek digital remote.
                            </p>
                        </div>
                        <Link
                            href="/gigs"
                            className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
                        >
                            <span>Lihat Semua Lowongan</span>
                            <ArrowRight className="size-4" />
                        </Link>
                    </motion.div>

                    {featuredGigs.length > 0 ? (
                        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {featuredGigs.map((gig, idx) => (
                                <motion.div
                                    key={gig.id}
                                    initial={{ opacity: 0, y: 28 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{ duration: 0.85, delay: (idx % 3) * 0.15, ease: EASE }}
                                >
                                    <GigCard gig={gig} />
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
                            <p className="text-sm font-medium text-slate-700">Belum ada lowongan aktif saat ini.</p>
                        </div>
                    )}
                </section>

                {/* Footer */}
                <footer className="border-t border-slate-200 bg-slate-50">
                    <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6">
                        <div className="flex items-center gap-2.5 text-sm font-bold text-slate-950">
                            <SambilanMark className="size-6 text-slate-950" />
                            <span>Sambilan</span>
                        </div>
                        <p className="text-xs text-slate-500">
                            Platform side gig lokal &amp; remote — satu akun untuk mencari dan membuka peluang kerja
                            sambilan.
                        </p>
                    </div>
                </footer>
            </div>
        </MotionConfig>
    );
}
