import { Link } from '@inertiajs/react';
import { ChevronDown, Mail, MessageSquare, Search } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input, InputGroup } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import PublicLayout from '@/layouts/PublicLayout';
import { cn } from '@/lib/utils';

type FaqCategory = 'all' | 'akun' | 'seeker' | 'employer' | 'chat';

interface FaqItem {
    id: string;
    category: Exclude<FaqCategory, 'all'>;
    question: string;
    answer: string;
}

const faqs: FaqItem[] = [
    {
        id: 'dual-mode',
        category: 'akun',
        question: 'Apakah saya harus membuat dua akun untuk mencari dan memasang sambilan?',
        answer: 'Tidak perlu. Di Sambilan, satu akun bisa digunakan untuk kedua peran sekaligus. Kamu cukup klik tombol switch mode di navbar atau sidebar untuk berpindah antara Mode Pencari Sambilan dan Mode Pemberi Sambilan kapan saja.',
    },
    {
        id: 'biaya',
        category: 'akun',
        question: 'Apakah pendaftaran dan pemasangan lowongan di Sambilan berbayar?',
        answer: 'Saat ini mendaftar akun, melamar sambilan, maupun memasang lowongan di Sambilan dapat digunakan secara gratis.',
    },
    {
        id: 'cara-lamar',
        category: 'seeker',
        question: 'Bagaimana cara melamar pekerjaan sambilan agar cepat dilirik?',
        answer: 'Pastikan profilmu (domisili, nomor kontak, keahlian, dan bio singkat) sudah terisi lengkap. Saat melamar, tulis pesan singkat yang relevan dengan jadwal dan pengalamanmu pada posisi tersebut.',
    },
    {
        id: 'batal-lamar',
        category: 'seeker',
        question: 'Bisakah saya membatalkan lamaran yang sudah terkirim?',
        answer: 'Bisa, selama status lamaranmu masih "Menunggu Review" (pending). Buka halaman Lamaran Saya atau detail lowongan terkait, lalu klik tombol Batalkan Lamaran.',
    },
    {
        id: 'interview',
        category: 'seeker',
        question: 'Di mana saya bisa melihat jadwal interview?',
        answer: 'Saat pemberi sambilan mengundangmu ke tahap interview, jadwal, lokasi atau link Google Meet, serta catatan khusus akan langsung tampil di kotak Undangan Interview pada halaman Lamaran Saya dan header ruang Chat.',
    },
    {
        id: 'pasang-gig',
        category: 'employer',
        question: 'Jenis pekerjaan apa saja yang bisa dipasang di Sambilan?',
        answer: 'Kamu bisa memasang lowongan kerja lokal onsite (khususnya area Soloraya dan sekitarnya) seperti barista part-time, kru event, fotografer, maupun pekerjaan remote/hybrid seperti desain grafis, admin chat, dan input data.',
    },
    {
        id: 'tutup-gig',
        category: 'employer',
        question: 'Bagaimana jika kuota pekerja sudah terpenuhi?',
        answer: 'Buka menu Kelola Lowongan di sidebar Pemberi Sambilan, klik Edit pada lowongan terkait, lalu ubah Status Publikasi menjadi "Tutup Lowongan" (Closed) agar tidak lagi menerima lamaran baru.',
    },
    {
        id: 'chat-realtime',
        category: 'chat',
        question: 'Bagaimana cara memulai chat dengan pemberi atau pencari sambilan?',
        answer: 'Chat dapat dimulai langsung dari kartu lamaran pada halaman Lamaran Saya (untuk Pencari Sambilan) atau dari daftar pelamar di halaman detail lowongan (untuk Pemberi Sambilan). Pesan terkirim secara real-time.',
    },
];

export default function Help() {
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState<FaqCategory>('all');
    const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

    const normalizedQuery = query.trim().toLowerCase();
    const filtered = faqs.filter((item) => {
        const matchCategory = category === 'all' || item.category === category;
        const matchQuery =
            !normalizedQuery ||
            item.question.toLowerCase().includes(normalizedQuery) ||
            item.answer.toLowerCase().includes(normalizedQuery);
        return matchCategory && matchQuery;
    });

    return (
        <PublicLayout
            title="Pusat Bantuan & FAQ"
            badge="Pusat Bantuan"
            heading="Ada yang bisa kami bantu?"
            subheading="Temukan jawaban cepat seputar akun dual-mode, cara melamar, pasang lowongan, hingga fitur chat real-time di Sambilan."
        >
            <div className="mx-auto max-w-3xl space-y-6">
                <InputGroup start={<Search />}>
                    <Input
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Cari pertanyaan, misalnya: dual mode, interview, batalkan lamaran..."
                        className="h-12 rounded-full bg-slate-50"
                    />
                </InputGroup>

                <div className="overflow-x-auto pb-1">
                    <Tabs value={category} onValueChange={(val) => setCategory(val as FaqCategory)}>
                        <TabsList>
                            <TabsTrigger value="all">Semua</TabsTrigger>
                            <TabsTrigger value="akun">Akun &amp; Mode</TabsTrigger>
                            <TabsTrigger value="seeker">Pencari Sambilan</TabsTrigger>
                            <TabsTrigger value="employer">Pemberi Sambilan</TabsTrigger>
                            <TabsTrigger value="chat">Chat</TabsTrigger>
                        </TabsList>
                    </Tabs>
                </div>

                {filtered.length > 0 ? (
                    <div className="space-y-3">
                        {filtered.map((item) => {
                            const isOpen = openId === item.id;
                            return (
                                <div
                                    key={item.id}
                                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-slate-300"
                                >
                                    <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        onClick={() => setOpenId(isOpen ? null : item.id)}
                                        className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-950 sm:text-base"
                                    >
                                        <span>{item.question}</span>
                                        <ChevronDown
                                            className={cn(
                                                'size-4 shrink-0 text-slate-400 transition-transform duration-200',
                                                isOpen && 'rotate-180 text-[#4B6BFB]',
                                            )}
                                        />
                                    </button>
                                    {isOpen && (
                                        <div className="border-t border-slate-100 px-5 pt-3 pb-4 text-sm leading-relaxed text-slate-600">
                                            {item.answer}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <Card variant="inset" className="items-center py-10 text-center">
                        <CardContent className="space-y-2">
                            <p className="text-sm font-semibold text-slate-900">
                                Tidak ada pertanyaan yang cocok dengan &ldquo;{query}&rdquo;.
                            </p>
                            <Button type="button" variant="outline" size="sm" onClick={() => setQuery('')}>
                                Reset Pencarian
                            </Button>
                        </CardContent>
                    </Card>
                )}

                <Card className="mt-10 bg-slate-50">
                    <CardHeader>
                        <CardTitle className="text-lg">Masih butuh bantuan lainnya?</CardTitle>
                        <CardDescription>
                            Tim Sambilan siap membantu pertanyaan seputar akun, lowongan, atau kendala teknis.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-wrap gap-3">
                        <Button asChild variant="ink">
                            <a href="mailto:halo@sambilan.id">
                                <Mail className="size-4" />
                                <span>Email halo@sambilan.id</span>
                            </a>
                        </Button>
                        <Button asChild variant="outline">
                            <Link href="/chat">
                                <MessageSquare className="size-4" />
                                <span>Buka Ruang Chat</span>
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </PublicLayout>
    );
}
