import { Link } from '@inertiajs/react';
import { ArrowRight, Briefcase, CheckCircle2, Clock, Plus, Users } from 'lucide-react';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge, StatusDot } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/AppLayout';
import { cn } from '@/lib/utils';
import { applicationStatusMeta, formatBudget, type Gig, type GigApplication, gigStatusMeta } from '@/types';

interface Stats {
    total_gigs: number;
    open_gigs: number;
    pending_applicants: number;
    accepted_workers: number;
}

interface Props {
    stats: Stats;
    recentApplications: GigApplication[];
    myGigs: Gig[];
}

function getInitials(name: string): string {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
}

export default function Dashboard({ stats, recentApplications, myGigs }: Props) {
    return (
        <AppLayout title="Dashboard Pemberi Sambilan">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="space-y-1.5">
                    <Badge variant="soft">
                        <Briefcase className="size-3" />
                        Workspace Pemberi Sambilan
                    </Badge>
                    <h1 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
                        Dashboard Perekrutan
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Kelola lowongan sambilan, pantau pelamar yang menunggu review, dan atur interview.
                    </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                    <Button asChild variant="outline">
                        <Link href="/employer/gigs">Semua Lowongan</Link>
                    </Button>
                    <Button asChild>
                        <Link href="/employer/gigs/create">
                            <Plus className="size-4" />
                            <span>Pasang Lowongan Baru</span>
                        </Link>
                    </Button>
                </div>
            </div>

            <section aria-label="Ringkasan statistik" className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <Card className="gap-2 py-5">
                    <CardHeader>
                        <CardDescription className="font-mono text-[11px] uppercase tracking-[0.06em]">
                            Total Lowongan
                        </CardDescription>
                        <CardAction>
                            <Briefcase className="size-4 text-muted-foreground" />
                        </CardAction>
                    </CardHeader>
                    <CardContent>
                        <p className="font-mono text-3xl font-bold tabular-nums text-foreground">{stats.total_gigs}</p>
                    </CardContent>
                </Card>

                <Card variant="brand" className="gap-2 py-5 shadow-panel">
                    <CardHeader>
                        <CardDescription className="font-mono text-[11px] uppercase tracking-[0.06em]">
                            Lowongan Aktif
                        </CardDescription>
                        <CardAction>
                            <StatusDot tone="brand" className="size-2 bg-soft" />
                        </CardAction>
                    </CardHeader>
                    <CardContent>
                        <p className="font-mono text-3xl font-bold tabular-nums text-brand-foreground">
                            {stats.open_gigs}
                        </p>
                    </CardContent>
                </Card>

                <Card className={cn('gap-2 py-5', stats.pending_applicants > 0 && 'shadow-raised ring-highlight/40')}>
                    <CardHeader>
                        <CardDescription className="font-mono text-[11px] uppercase tracking-[0.06em]">
                            Pelamar Menunggu
                        </CardDescription>
                        <CardAction>
                            {stats.pending_applicants > 0 ? (
                                <Badge variant="highlight">Perlu Review</Badge>
                            ) : (
                                <Clock className="size-4 text-muted-foreground" />
                            )}
                        </CardAction>
                    </CardHeader>
                    <CardContent>
                        <p
                            className={cn(
                                'font-mono text-3xl font-bold tabular-nums',
                                stats.pending_applicants > 0 ? 'text-highlight' : 'text-foreground',
                            )}
                        >
                            {stats.pending_applicants}
                        </p>
                    </CardContent>
                </Card>

                <Card className="gap-2 py-5">
                    <CardHeader>
                        <CardDescription className="font-mono text-[11px] uppercase tracking-[0.06em]">
                            Kandidat Diterima
                        </CardDescription>
                        <CardAction>
                            <CheckCircle2 className="size-4 text-primary" />
                        </CardAction>
                    </CardHeader>
                    <CardContent>
                        <p className="font-mono text-3xl font-bold tabular-nums text-primary">
                            {stats.accepted_workers}
                        </p>
                    </CardContent>
                </Card>
            </section>

            <div className="mt-6 grid gap-6 xl:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Pelamar Terbaru</CardTitle>
                        <CardDescription>Kandidat terbaru yang melamar ke lowonganmu.</CardDescription>
                        <CardAction>
                            <Button asChild variant="link" size="sm" className="px-0">
                                <Link href="/employer/gigs">
                                    <span>Kelola semua</span>
                                    <ArrowRight className="size-3.5" />
                                </Link>
                            </Button>
                        </CardAction>
                    </CardHeader>

                    <CardContent>
                        {recentApplications.length > 0 ? (
                            <ul className="divide-y divide-border">
                                {recentApplications.map((app) => {
                                    const badge = applicationStatusMeta[app.status];
                                    const seekerName = app.seeker?.name ?? 'Pelamar';
                                    return (
                                        <li key={app.id} className="py-3.5 first:pt-0 last:pb-0">
                                            <div className="flex items-start justify-between gap-3">
                                                <div className="flex min-w-0 items-start gap-3">
                                                    <Avatar className="mt-0.5 size-8">
                                                        <AvatarFallback>{getInitials(seekerName)}</AvatarFallback>
                                                    </Avatar>
                                                    <div className="min-w-0">
                                                        <p className="truncate text-sm font-semibold text-foreground">
                                                            {seekerName}
                                                        </p>
                                                        <p className="text-xs text-muted-foreground">
                                                            Melamar ke{' '}
                                                            {app.gig ? (
                                                                <Link
                                                                    href={`/employer/gigs/${app.gig.id}`}
                                                                    className="font-medium text-primary hover:underline"
                                                                >
                                                                    {app.gig.title}
                                                                </Link>
                                                            ) : (
                                                                'Lowongan'
                                                            )}
                                                        </p>
                                                        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                                                            {app.cover_note}
                                                        </p>
                                                    </div>
                                                </div>
                                                <Badge variant={badge.badgeVariant} className="shrink-0">
                                                    {badge.label}
                                                </Badge>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>
                        ) : (
                            <div className="rounded-2xl bg-surface p-6 text-center text-sm text-muted-foreground ring-1 ring-border/70">
                                Belum ada pelamar yang masuk. Pastikan status lowonganmu sudah <strong>Dibuka</strong>.
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Lowongan Terakhir</CardTitle>
                        <CardDescription>Daftar lowongan terbaru beserta jumlah pelamarnya.</CardDescription>
                        <CardAction>
                            <Button asChild variant="link" size="sm" className="px-0">
                                <Link href="/employer/gigs">
                                    <span>Lihat semua</span>
                                    <ArrowRight className="size-3.5" />
                                </Link>
                            </Button>
                        </CardAction>
                    </CardHeader>

                    <CardContent>
                        {myGigs.length > 0 ? (
                            <ul className="divide-y divide-border">
                                {myGigs.map((gig) => {
                                    const badge = gigStatusMeta[gig.status];
                                    return (
                                        <li key={gig.id} className="py-3.5 first:pt-0 last:pb-0">
                                            <div className="flex items-start justify-between gap-3">
                                                <div className="min-w-0">
                                                    <Link
                                                        href={`/employer/gigs/${gig.id}`}
                                                        className="block truncate text-sm font-semibold text-foreground transition-colors hover:text-primary"
                                                    >
                                                        {gig.title}
                                                    </Link>
                                                    <p className="mt-1 flex flex-wrap items-center gap-2 font-mono text-xs tabular-nums text-muted-foreground">
                                                        <span className="font-semibold text-primary">
                                                            {formatBudget(gig.budget_min, gig.budget_max, gig.pay_type)}
                                                        </span>
                                                        <span>&middot;</span>
                                                        <span className="inline-flex items-center gap-1">
                                                            <Users className="size-3" />
                                                            {gig.applications_count ?? 0} pelamar
                                                        </span>
                                                    </p>
                                                </div>
                                                <Badge variant={badge.badgeVariant} className="shrink-0">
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
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>
                        ) : (
                            <div className="space-y-3 rounded-2xl bg-surface p-6 text-center text-sm text-muted-foreground ring-1 ring-border/70">
                                <p>Kamu belum memasang lowongan sambilan apa pun.</p>
                                <Button asChild size="sm">
                                    <Link href="/employer/gigs/create">
                                        <Plus className="size-4" />
                                        <span>Buat Lowongan Pertama</span>
                                    </Link>
                                </Button>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
