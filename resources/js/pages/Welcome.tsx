import { Link } from '@inertiajs/react';
import { ArrowRight, Briefcase, Compass, Search, Sparkles } from 'lucide-react';

import GigCard from '@/components/GigCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Divider } from '@/components/ui/divider';
import { Input, InputGroup } from '@/components/ui/input';
import AppLayout from '@/layouts/AppLayout';
import type { Category, Gig } from '@/types';

interface Props {
    featuredGigs: Gig[];
    categories: Category[];
    openGigsCount: number;
}

export default function Welcome({ featuredGigs, categories, openGigsCount }: Props) {
    return (
        <AppLayout title="Cari & Pasang Side Gig">
            <Card variant="brand" className="gap-7 rounded-3xl px-6 py-10 shadow-raised sm:px-10 sm:py-14">
                <div className="max-w-3xl space-y-5">
                    <span className="inline-flex items-center gap-2 rounded-full bg-brand-foreground/15 px-3.5 py-1 text-xs font-semibold text-brand-foreground ring-1 ring-brand-foreground/25">
                        <span className="size-1.5 rounded-full bg-soft" aria-hidden />
                        <span className="font-mono tabular-nums">{openGigsCount}</span>
                        <span>side gig aktif siap dilamar</span>
                    </span>

                    <h1 className="text-3xl leading-[1.08] font-bold tracking-[-0.035em] text-brand-foreground sm:text-5xl">
                        Kerja sambilan fleksibel — dari kru event hingga proyek remote.
                    </h1>

                    <p className="max-w-2xl text-base leading-relaxed text-brand-foreground/85 sm:text-lg">
                        Sambilan mempertemukan pencari penghasilan tambahan dengan pemilik usaha dan penyelenggara
                        proyek. Satu akun untuk melamar side gig maupun merekrut pekerja harian.
                    </p>

                    <search className="pt-2">
                        <form action="/gigs" method="get" className="flex flex-col gap-3 sm:flex-row sm:items-center">
                            <label htmlFor="hero-search" className="sr-only">
                                Cari pekerjaan sambilan
                            </label>
                            <InputGroup start={<Search className="text-muted-foreground" />} className="flex-1">
                                <Input
                                    id="hero-search"
                                    name="q"
                                    type="search"
                                    spellCheck={false}
                                    enterKeyHint="search"
                                    placeholder="Cari barista, kru event, desain, admin..."
                                    className="h-12 rounded-full border-border/50 bg-card text-foreground shadow-panel placeholder:text-muted-foreground dark:border-white/15"
                                />
                            </InputGroup>
                            <Button type="submit" variant="ink" size="lg" className="shrink-0">
                                <span>Cari Side Gig</span>
                                <ArrowRight className="size-4" />
                            </Button>
                        </form>
                    </search>
                </div>
            </Card>

            <section aria-label="Dua mode Sambilan" className="mt-8 grid gap-5 md:grid-cols-2">
                <Card className="justify-between">
                    <CardHeader className="gap-3">
                        <Badge variant="soft">
                            <Compass className="size-3" />
                            Mode Pencari Gig
                        </Badge>
                        <CardTitle className="text-xl tracking-[-0.02em]">
                            Cari penghasilan tambahan sesuai waktumu
                        </CardTitle>
                        <CardDescription className="leading-relaxed">
                            Filter lowongan onsite dekat lokasimu atau remote dari rumah, lihat kisaran bayaran secara
                            transparan, dan lamar dalam satu menit.
                        </CardDescription>
                    </CardHeader>
                    <CardFooter className="flex-wrap gap-2.5 pt-2">
                        <Button asChild>
                            <Link href="/gigs">
                                <span>Jelajahi Lowongan</span>
                                <ArrowRight className="size-4" />
                            </Link>
                        </Button>
                        <Button asChild variant="outline">
                            <Link href="/register">Daftar Pencari Gig</Link>
                        </Button>
                    </CardFooter>
                </Card>

                <Card className="justify-between">
                    <CardHeader className="gap-3">
                        <Badge variant="highlight">
                            <Briefcase className="size-3" />
                            Mode Pemberi Gig
                        </Badge>
                        <CardTitle className="text-xl tracking-[-0.02em]">
                            Butuh bantuan cepat untuk event, toko, atau proyek?
                        </CardTitle>
                        <CardDescription className="leading-relaxed">
                            Pasang lowongan harian, per jam, atau borongan. Tinjau profil pelamar, jadwalkan interview,
                            dan chat kandidat langsung dari workspace sidebar.
                        </CardDescription>
                    </CardHeader>
                    <CardFooter className="flex-wrap gap-2.5 pt-2">
                        <Button asChild variant="ink">
                            <Link href="/employer/gigs/create">
                                <span>Pasang Side Gig</span>
                                <ArrowRight className="size-4" />
                            </Link>
                        </Button>
                        <Button asChild variant="outline">
                            <Link href="/register">Daftar Pemberi Gig</Link>
                        </Button>
                    </CardFooter>
                </Card>
            </section>

            {categories.length > 0 && (
                <section className="mt-10">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="text-lg font-bold tracking-[-0.02em] text-foreground">Kategori Populer</h2>
                        <Button asChild variant="link" size="sm" className="px-0">
                            <Link href="/gigs">
                                <span>Lihat semua</span>
                                <ArrowRight className="size-3.5" />
                            </Link>
                        </Button>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                        {categories.map((cat) => (
                            <Button key={cat.id} asChild variant="outline" size="sm">
                                <Link href={`/gigs?category=${encodeURIComponent(cat.slug)}`}>{cat.name}</Link>
                            </Button>
                        ))}
                    </div>
                </section>
            )}

            <Divider variant="mark" spacing="sm" />

            <section>
                <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                        <h2 className="text-2xl font-bold tracking-[-0.03em] text-foreground">Side Gig Terbaru</h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Gabungan pekerjaan lokal di lapangan dan proyek digital remote.
                        </p>
                    </div>
                    <Button asChild variant="outline" size="sm">
                        <Link href="/gigs">
                            <span>Semua Lowongan</span>
                            <ArrowRight className="size-4" />
                        </Link>
                    </Button>
                </div>

                {featuredGigs.length > 0 ? (
                    <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {featuredGigs.map((gig) => (
                            <GigCard key={gig.id} gig={gig} />
                        ))}
                    </div>
                ) : (
                    <Card variant="inset" className="mt-5 items-center py-10 text-center">
                        <CardContent className="flex flex-col items-center gap-2">
                            <Sparkles className="size-6 text-primary" />
                            <p className="text-sm font-medium text-foreground">Belum ada lowongan aktif saat ini.</p>
                            <p className="text-xs text-muted-foreground">
                                Jadilah yang pertama memasang side gig atau kembali lagi nanti.
                            </p>
                        </CardContent>
                    </Card>
                )}
            </section>
        </AppLayout>
    );
}
