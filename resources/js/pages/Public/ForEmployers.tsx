import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    Briefcase,
    CalendarCheck2,
    CheckCircle2,
    LayoutDashboard,
    MessageSquare,
    Sparkles,
    Users,
    Zap,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import PublicLayout from '@/layouts/PublicLayout';

interface Props {
    openGigsCount?: number;
}

const benefits = [
    {
        title: 'Rekrut Cepat untuk Kebutuhan Mendesak',
        desc: 'Butuh barista tambahan untuk akhir pekan, kru registrasi event di Soloraya, atau desainer konten? Pasang lowongan dalam 2 menit dan langsung terima pelamar.',
        icon: Zap,
    },
    {
        title: 'Workspace Sidebar Terstruktur',
        desc: 'Kelola seluruh lowongan aktif, draft, dan pelamar yang menunggu review dari satu dashboard rapi dengan indikator prioritas yang jelas.',
        icon: LayoutDashboard,
    },
    {
        title: 'Jadwalkan Interview & Chat Real-Time',
        desc: 'Kirim undangan interview lengkap dengan waktu dan lokasi/link Google Meet, lalu lanjutkan diskusi langsung lewat chat real-time bawaan.',
        icon: MessageSquare,
    },
];

const gigExamples = [
    {
        category: 'F&B & Barista',
        title: 'Barista Part-Time Weekend',
        type: 'Onsite · Soloraya',
        rate: 'Rp 150.000 – Rp 225.000 / hari',
    },
    {
        category: 'Event & Kru Lapangan',
        title: 'Kru Registrasi & Usher Pameran',
        type: 'Onsite · Event',
        rate: 'Rp 175.000 – Rp 250.000 / hari',
    },
    {
        category: 'Desain & Konten',
        title: 'Desain 12 Carousel Instagram',
        type: 'Remote · se-Indonesia',
        rate: 'Rp 400.000 – Rp 650.000 / proyek',
    },
    {
        category: 'Admin & Operasional',
        title: 'Admin Balas Chat Shift Malam',
        type: 'Hybrid / Remote',
        rate: 'Rp 30.000 – Rp 45.000 / jam',
    },
];

export default function ForEmployers({ openGigsCount = 0 }: Props) {
    return (
        <PublicLayout
            title="Untuk Pemberi Sambilan"
            badge="Solusi Rekrutmen Cepat UMKM & EO"
            heading="Temukan bantuan kerja sambilan yang tepat tanpa ribet."
            subheading="Dari kedai kopi, toko lokal, penyelenggara event di Soloraya, hingga proyek digital remote — rekrut pekerja harian & freelancer langsung dari satu workspace."
            heroActions={
                <>
                    <Button asChild variant="ink" size="lg">
                        <Link href="/employer/gigs/create">
                            <Briefcase className="size-4" />
                            <span>Pasang Sambilan Sekarang</span>
                        </Link>
                    </Button>
                    <Button asChild variant="outline" size="lg">
                        <Link href="/register">Daftar Akun Pemberi Sambilan</Link>
                    </Button>
                </>
            }
        >
            {/* 3 Core Benefits */}
            <section className="grid gap-5 md:grid-cols-3">
                {benefits.map((item) => {
                    const Icon = item.icon;
                    return (
                        <Card key={item.title} className="gap-3">
                            <CardHeader className="gap-3">
                                <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-[#cbe7ee] text-slate-950">
                                    <Icon className="size-5" />
                                </span>
                                <CardTitle className="text-lg">{item.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm leading-relaxed text-slate-600">{item.desc}</p>
                            </CardContent>
                        </Card>
                    );
                })}
            </section>

            {/* Popular Gig Templates */}
            <section className="mt-16">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <Badge variant="soft">Inspirasi Lowongan</Badge>
                        <h2 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-slate-950 sm:text-3xl">
                            Jenis pekerjaan yang paling sering dicari pemberi sambilan
                        </h2>
                    </div>
                    <p className="font-mono text-xs font-semibold text-slate-500">
                        {openGigsCount} lowongan aktif saat ini
                    </p>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {gigExamples.map((ex) => (
                        <Card key={ex.title} className="justify-between gap-4">
                            <CardHeader className="gap-2">
                                <Badge variant="secondary">{ex.category}</Badge>
                                <CardTitle className="text-base">{ex.title}</CardTitle>
                                <CardDescription className="text-xs">{ex.type}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="font-mono text-xs font-semibold text-[#3554e8]">{ex.rate}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Feature Checklist + CTA */}
            <section className="mt-16 rounded-3xl bg-[#4B6BFB] px-6 py-10 text-white sm:px-10 sm:py-12">
                <div className="grid items-center gap-8 lg:grid-cols-12">
                    <div className="space-y-4 lg:col-span-7">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                            <Sparkles className="size-3.5" />
                            Gratis Pasang Lowongan
                        </span>
                        <h2 className="text-2xl font-bold tracking-[-0.03em] sm:text-4xl">
                            Semua alat rekrutmen harian dalam satu tempat
                        </h2>
                        <ul className="grid gap-2.5 pt-2 text-sm text-white/90 sm:grid-cols-2">
                            {[
                                { icon: Users, text: 'Lihat profil, keahlian & tawaran pelamar' },
                                { icon: CalendarCheck2, text: 'Kirim jadwal & link interview otomatis' },
                                { icon: MessageSquare, text: 'Chat real-time langsung dengan kandidat' },
                                { icon: CheckCircle2, text: 'Ubah status Open / Draft / Closed kapan saja' },
                            ].map((feat) => {
                                const Icon = feat.icon;
                                return (
                                    <li key={feat.text} className="flex items-start gap-2">
                                        <Icon className="mt-0.5 size-4 shrink-0 text-[#cbe7ee]" />
                                        <span>{feat.text}</span>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-end">
                        <Button asChild variant="ink" size="lg" className="w-full sm:w-auto lg:w-64">
                            <Link href="/employer/gigs/create">
                                <span>Pasang Lowongan Pertama</span>
                                <ArrowRight className="size-4" />
                            </Link>
                        </Button>
                        <Button
                            asChild
                            variant="outline"
                            size="lg"
                            className="w-full border-white/30 bg-white/10 text-white hover:bg-white/20 sm:w-auto lg:w-64"
                        >
                            <Link href="/gigs">Lihat Contoh Lowongan</Link>
                        </Button>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
