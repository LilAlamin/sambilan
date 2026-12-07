import { Form, Link } from '@inertiajs/react';
import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { useEffect, useState } from 'react';

import GigCard from '@/components/GigCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input, InputGroup } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/AppLayout';
import type { ApplicationStatus, Category, Gig } from '@/types';

interface Filters {
    q: string;
    category: string;
    work_type: string;
    pay_type: string;
}

interface Props {
    gigs: Gig[];
    categories: Category[];
    filters: Filters;
    appliedStatuses?: Record<string, ApplicationStatus>;
}

const ALL_VALUE = '__all__';

export default function Index({ gigs, categories, filters, appliedStatuses = {} }: Props) {
    const [category, setCategory] = useState(filters.category || ALL_VALUE);
    const [workType, setWorkType] = useState(filters.work_type || ALL_VALUE);
    const [payType, setPayType] = useState(filters.pay_type || ALL_VALUE);

    useEffect(() => {
        setCategory(filters.category || ALL_VALUE);
        setWorkType(filters.work_type || ALL_VALUE);
        setPayType(filters.pay_type || ALL_VALUE);
    }, [filters.category, filters.work_type, filters.pay_type]);

    const hasActiveFilter = Boolean(filters.q || filters.category || filters.work_type || filters.pay_type);

    return (
        <AppLayout title="Cari Side Gig">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <h1 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
                        Jelajahi Side Gig
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Temukan pekerjaan sambilan lokal maupun remote sesuai keahlian dan waktumu.
                    </p>
                </div>
                <Badge variant="soft" className="font-mono">
                    {gigs.length} lowongan tersedia
                </Badge>
            </div>

            <Card className="mt-6">
                <CardContent>
                    <search>
                        <Form action="/gigs" method="get" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                            <div className="space-y-1.5 lg:col-span-2">
                                <Label htmlFor="q" className="text-xs text-muted-foreground">
                                    Kata kunci atau lokasi
                                </Label>
                                <InputGroup start={<Search />}>
                                    <Input
                                        id="q"
                                        name="q"
                                        type="search"
                                        spellCheck={false}
                                        enterKeyHint="search"
                                        defaultValue={filters.q}
                                        placeholder="Contoh: barista, desain, Kemang..."
                                    />
                                </InputGroup>
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="category-trigger" className="text-xs text-muted-foreground">
                                    Kategori
                                </Label>
                                <input type="hidden" name="category" value={category === ALL_VALUE ? '' : category} />
                                <Select value={category} onValueChange={setCategory}>
                                    <SelectTrigger id="category-trigger">
                                        <SelectValue placeholder="Semua Kategori" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value={ALL_VALUE}>Semua Kategori</SelectItem>
                                        {categories.map((cat) => (
                                            <SelectItem key={cat.id} value={cat.slug}>
                                                {cat.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="work-type-trigger" className="text-xs text-muted-foreground">
                                    Tipe Kerja
                                </Label>
                                <input type="hidden" name="work_type" value={workType === ALL_VALUE ? '' : workType} />
                                <Select value={workType} onValueChange={setWorkType}>
                                    <SelectTrigger id="work-type-trigger">
                                        <SelectValue placeholder="Semua Tipe" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value={ALL_VALUE}>Semua Tipe</SelectItem>
                                        <SelectItem value="onsite">Di Lokasi (Onsite)</SelectItem>
                                        <SelectItem value="remote">Remote / Online</SelectItem>
                                        <SelectItem value="hybrid">Hybrid</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="pay-type-trigger" className="text-xs text-muted-foreground">
                                    Skema Bayaran
                                </Label>
                                <input type="hidden" name="pay_type" value={payType === ALL_VALUE ? '' : payType} />
                                <Select value={payType} onValueChange={setPayType}>
                                    <SelectTrigger id="pay-type-trigger">
                                        <SelectValue placeholder="Semua Skema" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value={ALL_VALUE}>Semua Skema</SelectItem>
                                        <SelectItem value="hourly">Per Jam</SelectItem>
                                        <SelectItem value="daily">Per Hari</SelectItem>
                                        <SelectItem value="fixed">Borongan / Proyek</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 sm:col-span-2 lg:col-span-5">
                                <Button type="submit">
                                    <SlidersHorizontal className="size-4" />
                                    <span>Terapkan Filter</span>
                                </Button>
                                {hasActiveFilter && (
                                    <Button asChild variant="outline">
                                        <Link href="/gigs">
                                            <RotateCcw className="size-4" />
                                            <span>Reset</span>
                                        </Link>
                                    </Button>
                                )}
                            </div>
                        </Form>
                    </search>
                </CardContent>
            </Card>

            {gigs.length > 0 ? (
                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {gigs.map((gig) => (
                        <GigCard key={gig.id} gig={gig} applicationStatus={appliedStatuses[String(gig.id)]} />
                    ))}
                </div>
            ) : (
                <Card variant="inset" className="mt-8 items-center py-12 text-center">
                    <CardContent className="flex flex-col items-center gap-2">
                        <p className="text-base font-semibold text-foreground">
                            Belum ada lowongan yang cocok dengan filter tersebut.
                        </p>
                        <p className="text-sm text-muted-foreground">
                            Coba ubah kata kunci atau reset filter untuk melihat semua side gig.
                        </p>
                        {hasActiveFilter && (
                            <Button asChild className="mt-3">
                                <Link href="/gigs">Tampilkan Semua Lowongan</Link>
                            </Button>
                        )}
                    </CardContent>
                </Card>
            )}
        </AppLayout>
    );
}
