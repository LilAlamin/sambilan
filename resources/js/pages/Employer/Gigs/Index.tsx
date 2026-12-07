import { Link } from '@inertiajs/react';
import { Pencil, Plus, Users } from 'lucide-react';

import { Badge, StatusDot } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AppLayout from '@/layouts/AppLayout';
import { cn } from '@/lib/utils';
import { formatBudget, type Gig, gigStatusMeta, workTypeLabels } from '@/types';

interface Props {
    gigs: Gig[];
    filters: {
        status: string;
    };
}

export default function Index({ gigs, filters }: Props) {
    const tabs = [
        { value: '', label: 'Semua' },
        { value: 'open', label: 'Dibuka' },
        { value: 'draft', label: 'Draft' },
        { value: 'closed', label: 'Ditutup' },
    ];

    return (
        <AppLayout title="Kelola Lowongan">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <h1 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">Lowongan Saya</h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Atur status lowongan dan tinjau daftar pelamar per pekerjaan.
                    </p>
                </div>

                <Button asChild>
                    <Link href="/employer/gigs/create">
                        <Plus className="size-4" />
                        <span>Pasang Lowongan Baru</span>
                    </Link>
                </Button>
            </div>

            <nav aria-label="Filter status lowongan" className="mt-6">
                <div className="inline-flex flex-wrap items-center gap-0.5 rounded-full bg-muted p-1 ring-1 ring-inset ring-border/60">
                    {tabs.map((tab) => {
                        const active = filters.status === tab.value;
                        const href = tab.value ? `/employer/gigs?status=${tab.value}` : '/employer/gigs';

                        return (
                            <Link
                                key={tab.label}
                                href={href}
                                aria-current={active ? 'page' : undefined}
                                className={cn(
                                    'inline-flex h-8 items-center rounded-full px-4 text-sm font-semibold transition-[color,background-color,box-shadow] outline-none focus-visible:ring-2 focus-visible:ring-ring',
                                    active
                                        ? 'bg-card text-foreground shadow-[0_1px_2px_rgb(15_23_22/0.08),0_2px_8px_-2px_rgb(15_23_22/0.1)]'
                                        : 'text-muted-foreground hover:text-foreground',
                                )}
                            >
                                {tab.label}
                            </Link>
                        );
                    })}
                </div>
            </nav>

            {gigs.length > 0 ? (
                <div className="mt-6 space-y-4">
                    {gigs.map((gig) => {
                        const badge = gigStatusMeta[gig.status];

                        return (
                            <Card key={gig.id} className="transition-shadow hover:shadow-raised">
                                <CardContent className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                                    <div className="min-w-0 space-y-2">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <Badge variant={badge.badgeVariant}>
                                                <StatusDot
                                                    tone={
                                                        gig.status === 'open'
                                                            ? 'brand'
                                                            : gig.status === 'closed'
                                                              ? 'destructive'
                                                              : 'muted'
                                                    }
                                                />
                                                {badge.label}
                                            </Badge>
                                            <Badge variant="secondary">{gig.category?.name ?? 'Umum'}</Badge>
                                            <span className="text-xs text-muted-foreground">
                                                {workTypeLabels[gig.work_type]}
                                            </span>
                                        </div>

                                        <h2 className="text-lg font-semibold leading-snug text-foreground">
                                            <Link
                                                href={`/employer/gigs/${gig.id}`}
                                                className="transition-colors hover:text-primary"
                                            >
                                                {gig.title}
                                            </Link>
                                        </h2>

                                        <p className="flex flex-wrap items-center gap-2 font-mono text-xs tabular-nums text-muted-foreground">
                                            <span className="font-semibold text-primary">
                                                {formatBudget(gig.budget_min, gig.budget_max, gig.pay_type)}
                                            </span>
                                            <span>&middot;</span>
                                            <span className="inline-flex items-center gap-1">
                                                <Users className="size-3.5" />
                                                {gig.applications_count ?? 0} pelamar
                                            </span>
                                        </p>
                                    </div>

                                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                                        <Button asChild variant="soft" size="sm">
                                            <Link href={`/employer/gigs/${gig.id}`}>
                                                <Users className="size-3.5" />
                                                <span>Lihat Pelamar ({gig.applications_count ?? 0})</span>
                                            </Link>
                                        </Button>
                                        <Button asChild variant="outline" size="sm">
                                            <Link href={`/employer/gigs/${gig.id}/edit`}>
                                                <Pencil className="size-3.5" />
                                                <span>Edit</span>
                                            </Link>
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            ) : (
                <Card variant="inset" className="mt-8 items-center py-12 text-center">
                    <CardContent className="flex flex-col items-center gap-3">
                        <p className="text-base font-semibold text-foreground">
                            Belum ada lowongan pada kategori status ini.
                        </p>
                        <Button asChild>
                            <Link href="/employer/gigs/create">
                                <Plus className="size-4" />
                                <span>Pasang Lowongan Baru</span>
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
            )}
        </AppLayout>
    );
}
