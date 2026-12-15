import { Link } from '@inertiajs/react';
import { ArrowRight, Globe2, HeartHandshake, MapPin, ShieldCheck } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import PublicLayout from '@/layouts/PublicLayout';

interface Props {
    openGigsCount?: number;
}

const values = [
    {
        title: 'Transparan Sejak Awal',
        desc: 'Setiap lowongan mencantumkan skema bayaran, rentang nominal, lokasi, dan jadwal kerja dengan jelas sehingga kedua pihak bisa bersepakat secara adil.',
        icon: ShieldCheck,
    },
    {
        title: 'Berakar di Soloraya, Terbuka se-Indonesia',
        desc: 'Mendukung UMKM, kedai kopi, komunitas, dan penyelenggara event di wilayah Soloraya sekaligus membuka peluang kerja digital remote bagi talenta di seluruh Indonesia.',
        icon: Globe2,
    },
    {
        title: 'Satu Akun, Dua Peran',
        desc: 'Kami percaya siapa pun bisa menjadi pekerja sambilan hari ini dan membuka peluang kerja di hari esok — semuanya cukup dari satu akun terpadu.',
        icon: HeartHandshake,
    },
];

export default function About({ openGigsCount = 0 }: Props) {
    return (
        <PublicLayout
            title="Tentang Sambilan"
            badge="Tentang Kami"
            heading="Menghubungkan talenta fleksibel dengan peluang kerja nyata."
            subheading="Sambilan lahir untuk mempermudah anak muda, mahasiswa, dan pekerja kreatif menemukan penghasilan tambahan — sekaligus membantu pemilik usaha mendapatkan bantuan cepat."
        >
            <section className="grid gap-4 sm:grid-cols-3">
                {[
                    { label: 'Wilayah Fokus Onsite', value: 'Soloraya' },
                    { label: 'Cakupan Proyek Remote', value: 'se-Indonesia' },
                    { label: 'Sambilan Aktif Saat Ini', value: String(openGigsCount) },
                ].map((stat) => (
                    <Card key={stat.label} className="gap-1 text-center">
                        <CardContent className="pt-2">
                            <p className="font-mono text-2xl font-bold text-[#3554e8] sm:text-3xl">{stat.value}</p>
                            <p className="mt-1 text-xs font-medium text-slate-500">{stat.label}</p>
                        </CardContent>
                    </Card>
                ))}
            </section>

            <section className="mt-12 grid gap-5 md:grid-cols-3">
                {values.map((item) => {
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

            <section className="mt-14 rounded-3xl bg-slate-50 p-6 ring-1 ring-slate-200/80 sm:p-10">
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                    <div className="max-w-xl space-y-2">
                        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3554e8]">
                            <MapPin className="size-3.5" />
                            Soloraya &amp; Remote se-Indonesia
                        </p>
                        <h2 className="text-2xl font-bold tracking-[-0.03em] text-slate-950">
                            Siap bergabung di ekosistem Sambilan?
                        </h2>
                        <p className="text-sm leading-relaxed text-slate-600">
                            Jelajahi lowongan aktif hari ini atau pasang kebutuhan sambilan untuk usaha dan event-mu.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <Button asChild variant="ink" size="lg">
                            <Link href="/gigs">
                                <span>Jelajahi Sambilan</span>
                                <ArrowRight className="size-4" />
                            </Link>
                        </Button>
                        <Button asChild variant="outline" size="lg">
                            <Link href="/untuk-pemberi-gig">Untuk Pemberi Sambilan</Link>
                        </Button>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
