import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    Briefcase,
    CalendarClock,
    CheckCircle2,
    Clock,
    Compass,
    MessageSquare,
    Search,
    Sparkles,
    UserCheck,
    Wallet,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import PublicLayout from '@/layouts/PublicLayout';

const seekerSteps = [
    {
        step: '01',
        title: 'Buat Akun & Lengkapi Keahlian',
        desc: 'Daftar dalam 30 detik, tambahkan domisili (Soloraya atau kota lain), bio singkat, serta daftar keahlian seperti barista, kru event, desain, atau admin.',
        icon: UserCheck,
    },
    {
        step: '02',
        title: 'Filter Sambilan Sesuai Waktu',
        desc: 'Cari pekerjaan onsite dekat lokasimu, hybrid, atau 100% remote. Bandingkan kisaran bayaran per jam, per hari, maupun borongan secara transparan.',
        icon: Search,
    },
    {
        step: '03',
        title: 'Lamar & Pantau Progress Seleksi',
        desc: 'Kirim catatan lamaran singkat beserta tawaran bayaran opsional. Pantau status secara real-time: Terkirim, Shortlist, Undangan Interview, hingga Diterima.',
        icon: CalendarClock,
    },
    {
        step: '04',
        title: 'Chat Langsung & Mulai Kerja',
        desc: 'Koordinasikan jadwal shift, lokasi, atau brief proyek langsung lewat fitur chat real-time tanpa perlu pindah aplikasi.',
        icon: MessageSquare,
    },
];

const employerSteps = [
    {
        step: '01',
        title: 'Aktifkan Mode Pemberi Sambilan',
        desc: 'Cukup satu klik untuk berpindah ke Workspace Pemberi Sambilan dengan Sidebar khusus — tanpa perlu membuat akun terpisah.',
        icon: Briefcase,
    },
    {
        step: '02',
        title: 'Pasang Lowongan dalam 2 Menit',
        desc: 'Tentukan kategori, kuota orang, tipe kerja (onsite/remote/hybrid), jadwal shift, serta rentang bayaran yang jelas.',
        icon: Sparkles,
    },
    {
        step: '03',
        title: 'Seleksi & Jadwalkan Interview',
        desc: 'Review profil pelamar yang masuk, tandai Shortlist, atau kirim undangan interview lengkap dengan jadwal dan link/lokasi langsung dari dashboard.',
        icon: CheckCircle2,
    },
    {
        step: '04',
        title: 'Terima Kandidat & Koordinasi',
        desc: 'Begitu kandidat cocok, klik Terima dan mulai briefing melalui chat real-time yang terhubung langsung ke lamaran tersebut.',
        icon: MessageSquare,
    },
];

const paySchemes = [
    {
        name: 'Per Jam',
        badge: 'Fleksibel',
        desc: 'Cocok untuk admin chat malam, tutor privat, atau bantuan operasional singkat berdurasi 2–5 jam.',
        range: 'Rp 25.000 – Rp 60.000 / jam',
        icon: Clock,
    },
    {
        name: 'Per Hari / Shift',
        badge: 'Paling Populer',
        desc: 'Ideal untuk barista weekend, kru registrasi pameran, usher event, dan staf pop-up booth di Soloraya.',
        range: 'Rp 150.000 – Rp 300.000 / hari',
        icon: CalendarClock,
    },
    {
        name: 'Borongan / Proyek',
        badge: 'Remote Friendly',
        desc: 'Pas untuk desain konten Instagram, input katalog marketplace, fotografi workshop, hingga tugas web/IT.',
        range: 'Rp 300.000 – Rp 1.500.000 / proyek',
        icon: Wallet,
    },
];

export default function HowItWorks() {
    return (
        <PublicLayout
            title="Cara Kerja"
            badge="Alur Transparan & Cepat"
            heading="Dari daftar sampai mulai kerja tanpa proses berbelit."
            subheading="Sambilan dirancang agar pencari kerja sambilan dan pemilik usaha bisa langsung terhubung, memantau tahapan seleksi, dan berdiskusi real-time dalam satu akun."
            heroActions={
                <>
                    <Button asChild variant="ink" size="lg">
                        <Link href="/gigs">
                            <span>Jelajahi Sambilan</span>
                            <ArrowRight className="size-4" />
                        </Link>
                    </Button>
                    <Button asChild variant="outline" size="lg">
                        <Link href="/register">Buat Akun Gratis</Link>
                    </Button>
                </>
            }
        >
            {/* Interactive Tabs: Seeker vs Employer */}
            <section className="space-y-8">
                <Tabs defaultValue="seeker" className="items-center">
                    <TabsList className="h-12 p-1.5">
                        <TabsTrigger value="seeker" className="gap-2 px-5">
                            <Compass className="size-4" />
                            <span>Alur Pencari Sambilan</span>
                        </TabsTrigger>
                        <TabsTrigger value="employer" className="gap-2 px-5">
                            <Briefcase className="size-4" />
                            <span>Alur Pemberi Sambilan</span>
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="seeker" className="mt-6 w-full">
                        <div className="grid gap-5 md:grid-cols-2">
                            {seekerSteps.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <Card key={item.step} className="gap-3">
                                        <CardHeader className="gap-3">
                                            <div className="flex items-center justify-between">
                                                <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#cbe7ee] text-slate-950">
                                                    <Icon className="size-5" />
                                                </span>
                                                <span className="font-mono text-xs font-bold text-slate-400">
                                                    LANGKAH {item.step}
                                                </span>
                                            </div>
                                            <CardTitle className="text-lg">{item.title}</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-sm leading-relaxed text-slate-600">{item.desc}</p>
                                        </CardContent>
                                    </Card>
                                );
                            })}
                        </div>
                    </TabsContent>

                    <TabsContent value="employer" className="mt-6 w-full">
                        <div className="grid gap-5 md:grid-cols-2">
                            {employerSteps.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <Card key={item.step} className="gap-3">
                                        <CardHeader className="gap-3">
                                            <div className="flex items-center justify-between">
                                                <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#4B6BFB]/12 text-[#4B6BFB]">
                                                    <Icon className="size-5" />
                                                </span>
                                                <span className="font-mono text-xs font-bold text-slate-400">
                                                    LANGKAH {item.step}
                                                </span>
                                            </div>
                                            <CardTitle className="text-lg">{item.title}</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-sm leading-relaxed text-slate-600">{item.desc}</p>
                                        </CardContent>
                                    </Card>
                                );
                            })}
                        </div>
                    </TabsContent>
                </Tabs>
            </section>

            {/* Selection Pipeline */}
            <section className="mt-16 rounded-3xl bg-slate-950 px-6 py-10 text-white sm:px-10 sm:py-12">
                <div className="max-w-2xl">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#cbe7ee]">
                        Tracking Lamaran Transparan
                    </span>
                    <h2 className="mt-3 text-2xl font-bold tracking-[-0.03em] sm:text-3xl">
                        Selalu tahu posisi lamaranmu di setiap tahap
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        Tidak ada lagi lamaran yang menggantung tanpa kabar. Setiap perubahan status dari pemberi
                        sambilan langsung tampil di progress tracker kamu.
                    </p>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                        {
                            num: '1',
                            label: 'Lamaran Terkirim',
                            note: 'Profil & catatanmu masuk ke dashboard pemberi sambilan.',
                        },
                        { num: '2', label: 'Shortlist', note: 'Kamu masuk daftar kandidat prioritas yang cocok.' },
                        {
                            num: '3',
                            label: 'Tahap Interview',
                            note: 'Jadwal, lokasi/link Meet, & catatan tampil jelas.',
                        },
                        { num: '4', label: 'Diterima', note: 'Siap briefing via chat real-time & mulai bekerja.' },
                    ].map((stage) => (
                        <div
                            key={stage.num}
                            className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-[#cbe7ee]/40"
                        >
                            <span className="inline-flex size-8 items-center justify-center rounded-full bg-[#4B6BFB] font-mono text-xs font-bold text-white">
                                {stage.num}
                            </span>
                            <h3 className="mt-3 text-base font-semibold text-white">{stage.label}</h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{stage.note}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Pay Schemes */}
            <section className="mt-16">
                <div className="text-center">
                    <h2 className="text-2xl font-bold tracking-[-0.03em] text-slate-950 sm:text-3xl">
                        3 Skema Bayaran yang Jelas Sejak Awal
                    </h2>
                    <p className="mt-2 text-sm text-slate-600">
                        Setiap lowongan menampilkan skema dan kisaran bayaran transparan sebelum kamu melamar.
                    </p>
                </div>

                <div className="mt-8 grid gap-5 md:grid-cols-3">
                    {paySchemes.map((scheme) => {
                        const Icon = scheme.icon;
                        return (
                            <Card key={scheme.name} className="justify-between">
                                <CardHeader className="gap-3">
                                    <div className="flex items-center justify-between">
                                        <span className="inline-flex size-10 items-center justify-center rounded-xl bg-slate-100 text-slate-900">
                                            <Icon className="size-5" />
                                        </span>
                                        <Badge variant="soft">{scheme.badge}</Badge>
                                    </div>
                                    <CardTitle className="text-lg">{scheme.name}</CardTitle>
                                    <CardDescription className="leading-relaxed">{scheme.desc}</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <p className="rounded-xl bg-slate-50 px-3.5 py-2.5 font-mono text-xs font-semibold text-[#3554e8] ring-1 ring-slate-200/80">
                                        {scheme.range}
                                    </p>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </section>
        </PublicLayout>
    );
}
