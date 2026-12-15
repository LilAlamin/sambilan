import { Form, Link } from '@inertiajs/react';
import {
    ArrowRight,
    CalendarClock,
    CheckCircle2,
    ChevronDown,
    Clock,
    Compass,
    ExternalLink,
    FileText,
    MapPin,
    MessageSquare,
    Search,
    Trash2,
} from 'lucide-react';
import { useState } from 'react';

import ApplicationProgress from '@/components/ApplicationProgress';
import { Badge, StatusDot } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input, InputGroup } from '@/components/ui/input';
import { Tabs, TabsCount, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AppLayout from '@/layouts/AppLayout';
import { cn } from '@/lib/utils';
import {
    type ApplicationStatus,
    applicationStatusMeta,
    formatBudget,
    formatIDR,
    getEmployerDisplayName,
    type GigApplication,
    workTypeLabels,
} from '@/types';

interface Props {
    applications: GigApplication[];
}

function formatDateID(iso: string): string {
    const parsed = new Date(iso);
    if (Number.isNaN(parsed.getTime())) {
        return '';
    }
    return parsed.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
}

function statusDotClass(status: ApplicationStatus): string {
    switch (status) {
        case 'pending':
            return 'bg-amber-600';
        case 'shortlisted':
            return 'bg-sky-700';
        case 'interview':
            return 'bg-white';
        case 'accepted':
            return 'bg-emerald-600';
        case 'rejected':
            return 'bg-white';
    }
}

export default function Index({ applications }: Props) {
    const [activeFilter, setActiveFilter] = useState<'all' | ApplicationStatus>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [expandedNotes, setExpandedNotes] = useState<Record<number, boolean>>({});

    const counts: Record<'all' | ApplicationStatus, number> = {
        all: applications.length,
        pending: applications.filter((a) => a.status === 'pending').length,
        shortlisted: applications.filter((a) => a.status === 'shortlisted').length,
        interview: applications.filter((a) => a.status === 'interview').length,
        accepted: applications.filter((a) => a.status === 'accepted').length,
        rejected: applications.filter((a) => a.status === 'rejected').length,
    };

    const normalizedQuery = searchQuery.trim().toLowerCase();
    const filtered = applications.filter((app) => {
        const matchesTab = activeFilter === 'all' || app.status === activeFilter;
        if (!matchesTab) {
            return false;
        }
        if (!normalizedQuery) {
            return true;
        }
        const title = app.gig?.title.toLowerCase() ?? '';
        const employer = app.gig?.employer?.name.toLowerCase() ?? '';
        const category = app.gig?.category?.name.toLowerCase() ?? '';
        return (
            title.includes(normalizedQuery) || employer.includes(normalizedQuery) || category.includes(normalizedQuery)
        );
    });

    const toggleNote = (id: number) => {
        setExpandedNotes((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    const summaryCards: {
        key: 'all' | ApplicationStatus;
        label: string;
        value: number;
        icon: typeof FileText;
        iconBg: string;
        accentRing: string;
    }[] = [
        {
            key: 'all',
            label: 'Total Lamaran',
            value: counts.all,
            icon: FileText,
            iconBg: 'bg-slate-100 text-slate-700',
            accentRing: 'ring-slate-900/20',
        },
        {
            key: 'pending',
            label: 'Menunggu Review',
            value: counts.pending,
            icon: Clock,
            iconBg: 'bg-amber-100 text-amber-800',
            accentRing: 'ring-amber-400/50',
        },
        {
            key: 'interview',
            label: 'Jadwal Interview',
            value: counts.interview,
            icon: CalendarClock,
            iconBg: 'bg-[#4B6BFB]/12 text-[#4B6BFB]',
            accentRing: 'ring-[#4B6BFB]/40',
        },
        {
            key: 'accepted',
            label: 'Diterima',
            value: counts.accepted,
            icon: CheckCircle2,
            iconBg: 'bg-emerald-100 text-emerald-700',
            accentRing: 'ring-emerald-400/50',
        },
    ];

    const tabs: { key: 'all' | ApplicationStatus; label: string }[] = [
        { key: 'all', label: 'Semua' },
        { key: 'pending', label: 'Menunggu' },
        { key: 'shortlisted', label: 'Shortlist' },
        { key: 'interview', label: 'Interview' },
        { key: 'accepted', label: 'Diterima' },
        { key: 'rejected', label: 'Belum Lolos' },
    ];

    return (
        <AppLayout title="Lamaran Saya">
            {/* Page header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <h1 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
                        Progress Lamaran Saya
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Pantau tahapan seleksi, jadwal interview, dan status penerimaan setiap kerja sambilan.
                    </p>
                </div>
                <Button asChild variant="ink">
                    <Link href="/gigs">
                        <Compass className="size-4" />
                        <span>Cari Sambilan Lain</span>
                    </Link>
                </Button>
            </div>

            {/* Clickable summary KPI strip */}
            {applications.length > 0 && (
                <section aria-label="Ringkasan status lamaran" className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {summaryCards.map((item) => {
                        const Icon = item.icon;
                        const selected = activeFilter === item.key;
                        return (
                            <button
                                key={item.key}
                                type="button"
                                onClick={() => setActiveFilter(item.key)}
                                aria-pressed={selected}
                                className={cn(
                                    'flex cursor-pointer items-center justify-between gap-3 rounded-2xl bg-card p-4 text-left shadow-xs ring-1 transition-all hover:shadow-panel',
                                    selected ? cn('ring-2', item.accentRing) : 'ring-border/70',
                                )}
                            >
                                <div>
                                    <p className="text-xs font-medium text-muted-foreground">{item.label}</p>
                                    <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-foreground">
                                        {item.value}
                                    </p>
                                </div>
                                <span
                                    className={cn(
                                        'inline-flex size-10 shrink-0 items-center justify-center rounded-xl',
                                        item.iconBg,
                                    )}
                                >
                                    <Icon className="size-5" />
                                </span>
                            </button>
                        );
                    })}
                </section>
            )}

            {/* Filter tabs + quick search */}
            {applications.length > 0 && (
                <div className="mt-6 flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
                    <div className="overflow-x-auto pb-1">
                        <Tabs
                            value={activeFilter}
                            onValueChange={(value) => setActiveFilter(value as 'all' | ApplicationStatus)}
                        >
                            <TabsList>
                                {tabs.map((tab) => (
                                    <TabsTrigger key={tab.key} value={tab.key}>
                                        <span>{tab.label}</span>
                                        <TabsCount>{counts[tab.key]}</TabsCount>
                                    </TabsTrigger>
                                ))}
                            </TabsList>
                        </Tabs>
                    </div>

                    <InputGroup start={<Search />} className="w-full lg:w-72">
                        <Input
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Cari lowongan atau pemberi sambilan..."
                            aria-label="Cari lamaran"
                            className="h-10 rounded-full"
                        />
                    </InputGroup>
                </div>
            )}

            {/* Application list */}
            {filtered.length > 0 ? (
                <div className="mt-5 space-y-4">
                    {filtered.map((app) => {
                        const badge = applicationStatusMeta[app.status];
                        const isPriority = app.status === 'interview' || app.status === 'accepted';
                        const noteOpen = Boolean(expandedNotes[app.id]);
                        const appliedDate = formatDateID(app.created_at);

                        return (
                            <Card
                                key={app.id}
                                className={cn(
                                    'gap-4 transition-shadow hover:shadow-raised',
                                    app.status === 'interview' && 'ring-[#4B6BFB]/35',
                                    app.status === 'accepted' && 'ring-emerald-300/80',
                                )}
                            >
                                <CardContent className="space-y-4">
                                    {/* Top card header: Badges, title, meta + right actions */}
                                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                                        <div className="min-w-0 space-y-2">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <Badge variant={badge.badgeVariant}>
                                                    <StatusDot className={statusDotClass(app.status)} />
                                                    {badge.label}
                                                </Badge>
                                                {app.gig?.category && (
                                                    <Badge variant="secondary">{app.gig.category.name}</Badge>
                                                )}
                                                {app.gig && (
                                                    <Badge variant="outline">{workTypeLabels[app.gig.work_type]}</Badge>
                                                )}
                                            </div>

                                            <h2 className="text-lg font-bold leading-snug tracking-[-0.015em] text-foreground">
                                                {app.gig ? (
                                                    <Link
                                                        href={`/gigs/${app.gig.id}`}
                                                        className="transition-colors hover:text-primary"
                                                    >
                                                        {app.gig.title}
                                                    </Link>
                                                ) : (
                                                    'Lowongan tidak tersedia'
                                                )}
                                            </h2>

                                            {app.gig && (
                                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                                                    <span className="font-mono font-semibold tabular-nums text-primary">
                                                        {formatBudget(
                                                            app.gig.budget_min,
                                                            app.gig.budget_max,
                                                            app.gig.pay_type,
                                                        )}
                                                    </span>
                                                    <span>&middot;</span>
                                                    <span>{getEmployerDisplayName(app.gig.employer)}</span>
                                                    {app.gig.location && (
                                                        <>
                                                            <span>&middot;</span>
                                                            <span className="inline-flex items-center gap-1">
                                                                <MapPin className="size-3" />
                                                                {app.gig.location}
                                                            </span>
                                                        </>
                                                    )}
                                                    {appliedDate && (
                                                        <>
                                                            <span>&middot;</span>
                                                            <span>Dikirim {appliedDate}</span>
                                                        </>
                                                    )}
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex shrink-0 flex-wrap items-center gap-2">
                                            <Form action={`/applications/${app.id}/chat`} method="post">
                                                {({ processing }) => (
                                                    <Button
                                                        type="submit"
                                                        variant={isPriority ? 'default' : 'outline'}
                                                        size="sm"
                                                        disabled={processing}
                                                    >
                                                        <MessageSquare className="size-3.5" />
                                                        <span>
                                                            {processing
                                                                ? 'Membuka...'
                                                                : isPriority
                                                                  ? 'Chat Pemberi Sambilan'
                                                                  : 'Chat'}
                                                        </span>
                                                    </Button>
                                                )}
                                            </Form>

                                            {app.gig && (
                                                <Button asChild variant="outline" size="sm">
                                                    <Link href={`/gigs/${app.gig.id}`}>
                                                        <span>Detail</span>
                                                        <ExternalLink className="size-3.5" />
                                                    </Link>
                                                </Button>
                                            )}

                                            {app.status === 'pending' && (
                                                <Dialog>
                                                    <DialogTrigger asChild>
                                                        <Button
                                                            type="button"
                                                            variant="ghost"
                                                            size="sm"
                                                            className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                                                        >
                                                            <Trash2 className="size-3.5" />
                                                            <span>Batalkan</span>
                                                        </Button>
                                                    </DialogTrigger>
                                                    <DialogContent>
                                                        <DialogHeader>
                                                            <DialogTitle>Batalkan lamaran?</DialogTitle>
                                                            <DialogDescription>
                                                                Lamaran untuk &ldquo;
                                                                {app.gig?.title ?? 'lowongan ini'}
                                                                &rdquo; akan dihapus dari daftar lamaranmu.
                                                            </DialogDescription>
                                                        </DialogHeader>
                                                        <DialogFooter>
                                                            <DialogClose asChild>
                                                                <Button type="button" variant="outline">
                                                                    Kembali
                                                                </Button>
                                                            </DialogClose>
                                                            <Form action={`/applications/${app.id}`} method="delete">
                                                                {({ processing }) => (
                                                                    <Button
                                                                        type="submit"
                                                                        variant="destructive"
                                                                        disabled={processing}
                                                                    >
                                                                        {processing ? 'Membatalkan...' : 'Ya, Batalkan'}
                                                                    </Button>
                                                                )}
                                                            </Form>
                                                        </DialogFooter>
                                                    </DialogContent>
                                                </Dialog>
                                            )}
                                        </div>
                                    </div>

                                    {/* Connected Stepper Progress Box */}
                                    <div className="rounded-2xl bg-surface p-4 ring-1 ring-border/70">
                                        <ApplicationProgress application={app} />
                                    </div>

                                    {/* Polished expandable cover note */}
                                    <div className="overflow-hidden rounded-2xl bg-surface/60 ring-1 ring-border/60">
                                        <button
                                            type="button"
                                            aria-expanded={noteOpen}
                                            onClick={() => toggleNote(app.id)}
                                            className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
                                        >
                                            <span className="flex flex-wrap items-center gap-2">
                                                <span>Catatan lamaran yang kamu kirim</span>
                                                {app.proposed_pay && (
                                                    <span className="rounded-full bg-card px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-primary ring-1 ring-border">
                                                        Tawaran: {formatIDR(app.proposed_pay)}
                                                    </span>
                                                )}
                                            </span>
                                            <ChevronDown
                                                className={cn(
                                                    'size-4 shrink-0 transition-transform duration-200',
                                                    noteOpen && 'rotate-180 text-primary',
                                                )}
                                            />
                                        </button>
                                        {noteOpen && (
                                            <div className="border-t border-border/60 px-4 py-3 text-sm leading-relaxed text-foreground">
                                                <p className="whitespace-pre-line">{app.cover_note}</p>
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            ) : (
                <Card variant="inset" className="mt-6 items-center py-12 text-center">
                    <CardContent className="flex flex-col items-center gap-2">
                        <p className="text-base font-semibold text-foreground">
                            {applications.length === 0
                                ? 'Kamu belum mengirim lamaran.'
                                : 'Tidak ada lamaran yang cocok dengan filter ini.'}
                        </p>
                        <p className="text-sm text-muted-foreground">
                            {applications.length === 0
                                ? 'Mulai jelajahi lowongan kerja sambilan lokal dan remote yang cocok untukmu.'
                                : 'Coba ganti tab status atau kosongkan pencarian untuk melihat semua lamaranmu.'}
                        </p>
                        {applications.length === 0 ? (
                            <Button asChild variant="ink" className="mt-3">
                                <Link href="/gigs">
                                    <span>Jelajahi Sambilan</span>
                                    <ArrowRight className="size-4" />
                                </Link>
                            </Button>
                        ) : (
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                className="mt-2"
                                onClick={() => {
                                    setActiveFilter('all');
                                    setSearchQuery('');
                                }}
                            >
                                Tampilkan Semua Lamaran
                            </Button>
                        )}
                    </CardContent>
                </Card>
            )}
        </AppLayout>
    );
}
