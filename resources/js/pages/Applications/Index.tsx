import { Form, Link } from '@inertiajs/react';
import { ArrowRight, Compass, ExternalLink, MessageSquare, Trash2 } from 'lucide-react';
import { useState } from 'react';

import ApplicationProgress from '@/components/ApplicationProgress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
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
import { Tabs, TabsCount, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AppLayout from '@/layouts/AppLayout';
import { type ApplicationStatus, applicationStatusMeta, formatBudget, formatIDR, type GigApplication } from '@/types';

interface Props {
    applications: GigApplication[];
}

export default function Index({ applications }: Props) {
    const [activeFilter, setActiveFilter] = useState<'all' | ApplicationStatus>('all');

    const counts: Record<'all' | ApplicationStatus, number> = {
        all: applications.length,
        pending: applications.filter((a) => a.status === 'pending').length,
        shortlisted: applications.filter((a) => a.status === 'shortlisted').length,
        interview: applications.filter((a) => a.status === 'interview').length,
        accepted: applications.filter((a) => a.status === 'accepted').length,
        rejected: applications.filter((a) => a.status === 'rejected').length,
    };

    const filtered = activeFilter === 'all' ? applications : applications.filter((app) => app.status === activeFilter);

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
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <h1 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
                        Progress Lamaran Saya
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Cek tahapan seleksi, jadwal interview, dan status penerimaan setiap side gig.
                    </p>
                </div>
                <Button asChild>
                    <Link href="/gigs">
                        <Compass className="size-4" />
                        <span>Cari Side Gig Lain</span>
                    </Link>
                </Button>
            </div>

            {applications.length > 0 && (
                <div className="mt-6 overflow-x-auto pb-1">
                    <Tabs
                        value={activeFilter}
                        onValueChange={(value) => setActiveFilter(value as 'all' | ApplicationStatus)}
                    >
                        <TabsList variant="line">
                            {tabs.map((tab) => (
                                <TabsTrigger key={tab.key} value={tab.key}>
                                    <span>{tab.label}</span>
                                    <TabsCount>{counts[tab.key]}</TabsCount>
                                </TabsTrigger>
                            ))}
                        </TabsList>
                    </Tabs>
                </div>
            )}

            {filtered.length > 0 ? (
                <div className="mt-6 space-y-5">
                    {filtered.map((app) => {
                        const badge = applicationStatusMeta[app.status];

                        return (
                            <Card key={app.id}>
                                <CardHeader className="gap-2">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <Badge variant={badge.badgeVariant}>{badge.label}</Badge>
                                        {app.gig?.category && (
                                            <Badge variant="secondary">{app.gig.category.name}</Badge>
                                        )}
                                    </div>

                                    <CardTitle className="text-lg">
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
                                    </CardTitle>

                                    {app.gig && (
                                        <CardDescription className="font-mono text-xs tabular-nums">
                                            <span className="font-semibold text-primary">
                                                {formatBudget(app.gig.budget_min, app.gig.budget_max, app.gig.pay_type)}
                                            </span>{' '}
                                            &middot; {app.gig.employer?.name ?? 'Pemberi Gig'}
                                        </CardDescription>
                                    )}

                                    <CardAction className="flex flex-wrap items-center gap-2">
                                        <Form action={`/applications/${app.id}/chat`} method="post">
                                            {({ processing }) => (
                                                <Button type="submit" size="sm" disabled={processing}>
                                                    <MessageSquare className="size-3.5" />
                                                    <span>{processing ? 'Membuka...' : 'Chat'}</span>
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
                                                        className="text-destructive hover:text-destructive"
                                                    >
                                                        <Trash2 className="size-3.5" />
                                                        <span>Batalkan</span>
                                                    </Button>
                                                </DialogTrigger>
                                                <DialogContent>
                                                    <DialogHeader>
                                                        <DialogTitle>Batalkan lamaran?</DialogTitle>
                                                        <DialogDescription>
                                                            Lamaran untuk &ldquo;{app.gig?.title ?? 'lowongan ini'}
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
                                    </CardAction>
                                </CardHeader>

                                <CardContent className="space-y-4">
                                    <div className="rounded-2xl bg-surface p-4 ring-1 ring-border/70">
                                        <ApplicationProgress application={app} />
                                    </div>

                                    <details className="rounded-2xl bg-surface/60 px-4 py-3 text-sm ring-1 ring-border/60">
                                        <summary className="cursor-pointer text-xs font-semibold text-muted-foreground hover:text-foreground">
                                            Lihat catatan lamaran yang kamu kirim
                                        </summary>
                                        <p className="mt-2 whitespace-pre-line text-sm text-foreground">
                                            {app.cover_note}
                                        </p>
                                        {app.proposed_pay && (
                                            <p className="mt-2 font-mono text-xs font-semibold tabular-nums text-primary">
                                                Tawaran bayaranmu: {formatIDR(app.proposed_pay)}
                                            </p>
                                        )}
                                    </details>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            ) : (
                <Card variant="inset" className="mt-8 items-center py-12 text-center">
                    <CardContent className="flex flex-col items-center gap-2">
                        <p className="text-base font-semibold text-foreground">
                            {applications.length === 0
                                ? 'Kamu belum mengirim lamaran.'
                                : 'Belum ada lamaran pada tahap ini.'}
                        </p>
                        <p className="text-sm text-muted-foreground">
                            {applications.length === 0
                                ? 'Mulai jelajahi lowongan side gig lokal dan remote yang cocok untukmu.'
                                : 'Coba pilih tab tahap lainnya untuk melihat semua lamaranmu.'}
                        </p>
                        {applications.length === 0 && (
                            <Button asChild className="mt-3">
                                <Link href="/gigs">
                                    <span>Jelajahi Side Gig</span>
                                    <ArrowRight className="size-4" />
                                </Link>
                            </Button>
                        )}
                    </CardContent>
                </Card>
            )}
        </AppLayout>
    );
}
