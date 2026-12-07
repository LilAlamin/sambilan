import { Form, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    CalendarClock,
    Check,
    ExternalLink,
    Mail,
    MapPin,
    MessageSquare,
    Pencil,
    Phone,
    Star,
    Trash2,
    X,
} from 'lucide-react';
import { useState } from 'react';

import ApplicationProgress from '@/components/ApplicationProgress';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge, StatusDot } from '@/components/ui/badge';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/AppLayout';
import {
    applicationStatusMeta,
    formatBudget,
    formatIDR,
    type Gig,
    type GigApplication,
    gigStatusMeta,
    workTypeLabels,
} from '@/types';

interface Props {
    gig: Gig;
}

function getInitials(name: string): string {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
}

function ApplicantCard({ app }: { app: GigApplication }) {
    const [interviewDialogOpen, setInterviewDialogOpen] = useState(false);
    const appBadge = applicationStatusMeta[app.status];
    const seeker = app.seeker;
    const seekerName = seeker?.name ?? 'Pelamar';

    return (
        <Card className={app.status === 'pending' ? 'shadow-raised ring-highlight/30' : undefined}>
            <CardHeader className="gap-3">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-3">
                        <Avatar className="size-10">
                            <AvatarFallback>{getInitials(seekerName)}</AvatarFallback>
                        </Avatar>
                        <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2">
                                <CardTitle className="text-base">{seekerName}</CardTitle>
                                <Badge variant={appBadge.badgeVariant}>{appBadge.label}</Badge>
                            </div>

                            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                                {seeker?.location && (
                                    <span className="inline-flex items-center gap-1">
                                        <MapPin className="size-3.5" />
                                        {seeker.location}
                                    </span>
                                )}
                                {seeker?.phone && (
                                    <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                                        <Phone className="size-3.5" />
                                        {seeker.phone}
                                    </span>
                                )}
                                {seeker?.email && (
                                    <span className="inline-flex items-center gap-1">
                                        <Mail className="size-3.5" />
                                        {seeker.email}
                                    </span>
                                )}
                            </div>

                            {seeker?.skills && (
                                <div className="flex flex-wrap gap-1.5 pt-0.5">
                                    {seeker.skills
                                        .split(',')
                                        .map((skill) => skill.trim())
                                        .filter(Boolean)
                                        .map((skill) => (
                                            <Badge key={skill} variant="outline" className="font-normal">
                                                {skill}
                                            </Badge>
                                        ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Form action={`/applications/${app.id}/chat`} method="post">
                            {({ processing }) => (
                                <Button type="submit" variant="outline" size="sm" disabled={processing}>
                                    <MessageSquare className="size-3.5" />
                                    <span>{processing ? 'Membuka...' : 'Chat'}</span>
                                </Button>
                            )}
                        </Form>

                        <Form action={`/employer/applications/${app.id}`} method="patch">
                            {({ processing }) => (
                                <>
                                    <input type="hidden" name="status" value="shortlisted" />
                                    <Button
                                        type="submit"
                                        variant="soft"
                                        size="sm"
                                        disabled={processing || app.status === 'shortlisted'}
                                    >
                                        <Star className="size-3.5" />
                                        <span>Shortlist</span>
                                    </Button>
                                </>
                            )}
                        </Form>

                        <Dialog open={interviewDialogOpen} onOpenChange={setInterviewDialogOpen}>
                            <DialogTrigger asChild>
                                <Button type="button" variant="highlight" size="sm">
                                    <CalendarClock className="size-3.5" />
                                    <span>Undang Interview</span>
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-lg">
                                <DialogHeader>
                                    <DialogTitle>Jadwalkan Interview</DialogTitle>
                                    <DialogDescription>
                                        Kirim jadwal interview untuk {seekerName}. Info ini akan langsung muncul di
                                        progress lamaran pelamar.
                                    </DialogDescription>
                                </DialogHeader>

                                <Form
                                    action={`/employer/applications/${app.id}`}
                                    method="patch"
                                    onSuccess={() => setInterviewDialogOpen(false)}
                                    className="space-y-4"
                                >
                                    {({ errors, processing }) => (
                                        <>
                                            <input type="hidden" name="status" value="interview" />

                                            <div className="space-y-1.5">
                                                <Label htmlFor={`interview-schedule-${app.id}`}>Jadwal Interview</Label>
                                                <Input
                                                    id={`interview-schedule-${app.id}`}
                                                    name="interview_schedule"
                                                    type="text"
                                                    defaultValue={app.interview_schedule ?? ''}
                                                    placeholder="Contoh: Minggu, 7 Des · 14:00 WIB"
                                                    aria-invalid={Boolean(errors.interview_schedule)}
                                                />
                                                {errors.interview_schedule && (
                                                    <p className="text-xs font-medium text-destructive">
                                                        {errors.interview_schedule}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="space-y-1.5">
                                                <Label htmlFor={`interview-location-${app.id}`}>
                                                    Lokasi / Link Google Meet
                                                </Label>
                                                <Input
                                                    id={`interview-location-${app.id}`}
                                                    name="interview_location"
                                                    type="text"
                                                    defaultValue={app.interview_location ?? ''}
                                                    placeholder="Contoh: meet.google.com/xxx atau alamat kedai"
                                                    aria-invalid={Boolean(errors.interview_location)}
                                                />
                                                {errors.interview_location && (
                                                    <p className="text-xs font-medium text-destructive">
                                                        {errors.interview_location}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="space-y-1.5">
                                                <Label htmlFor={`employer-note-${app.id}`}>
                                                    Catatan untuk Pelamar (opsional)
                                                </Label>
                                                <Textarea
                                                    id={`employer-note-${app.id}`}
                                                    name="employer_note"
                                                    rows={3}
                                                    defaultValue={app.employer_note ?? ''}
                                                    placeholder="Contoh: Siapkan portofolio singkat atau datang 10 menit lebih awal."
                                                    aria-invalid={Boolean(errors.employer_note)}
                                                />
                                                {errors.employer_note && (
                                                    <p className="text-xs font-medium text-destructive">
                                                        {errors.employer_note}
                                                    </p>
                                                )}
                                            </div>

                                            <DialogFooter>
                                                <DialogClose asChild>
                                                    <Button type="button" variant="outline">
                                                        Batal
                                                    </Button>
                                                </DialogClose>
                                                <Button type="submit" disabled={processing}>
                                                    {processing ? 'Menyimpan...' : 'Kirim Undangan'}
                                                </Button>
                                            </DialogFooter>
                                        </>
                                    )}
                                </Form>
                            </DialogContent>
                        </Dialog>

                        <Form action={`/employer/applications/${app.id}`} method="patch">
                            {({ processing }) => (
                                <>
                                    <input type="hidden" name="status" value="accepted" />
                                    <Button type="submit" size="sm" disabled={processing || app.status === 'accepted'}>
                                        <Check className="size-3.5" />
                                        <span>Terima</span>
                                    </Button>
                                </>
                            )}
                        </Form>

                        <Form action={`/employer/applications/${app.id}`} method="patch">
                            {({ processing }) => (
                                <>
                                    <input type="hidden" name="status" value="rejected" />
                                    <Button
                                        type="submit"
                                        variant="ghost"
                                        size="sm"
                                        disabled={processing || app.status === 'rejected'}
                                        className="text-destructive hover:text-destructive"
                                    >
                                        <X className="size-3.5" />
                                        <span>Tolak</span>
                                    </Button>
                                </>
                            )}
                        </Form>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="space-y-4">
                <div className="rounded-2xl bg-surface p-4 ring-1 ring-border/70">
                    <ApplicationProgress application={app} compact />
                </div>

                <div className="rounded-2xl bg-surface/60 p-4 text-sm ring-1 ring-border/60">
                    <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground">
                        Pesan Lamaran
                    </p>
                    <p className="mt-1.5 whitespace-pre-line text-foreground">{app.cover_note}</p>
                    {app.proposed_pay && (
                        <p className="mt-2 font-mono text-xs font-semibold tabular-nums text-primary">
                            Tawaran bayaran pelamar: {formatIDR(app.proposed_pay)}
                        </p>
                    )}
                </div>

                {seeker?.bio && <p className="text-xs text-muted-foreground">Bio pelamar: {seeker.bio}</p>}
            </CardContent>
        </Card>
    );
}

export default function Show({ gig }: Props) {
    const statusBadge = gigStatusMeta[gig.status];
    const applications = gig.applications ?? [];

    return (
        <AppLayout title={`Kelola: ${gig.title}`}>
            <div className="mb-4">
                <Button asChild variant="ghost" size="sm" className="-ml-2">
                    <Link href="/employer/gigs">
                        <ArrowLeft className="size-4" />
                        <span>Kembali ke daftar lowongan saya</span>
                    </Link>
                </Button>
            </div>

            <Card>
                <CardHeader className="gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                        <Badge variant={statusBadge.badgeVariant}>
                            <StatusDot
                                tone={
                                    gig.status === 'open' ? 'brand' : gig.status === 'closed' ? 'destructive' : 'muted'
                                }
                            />
                            {statusBadge.label}
                        </Badge>
                        <Badge variant="secondary">{gig.category?.name ?? 'Umum'}</Badge>
                        <span className="text-xs text-muted-foreground">{workTypeLabels[gig.work_type]}</span>
                    </div>

                    <h1 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">{gig.title}</h1>
                    <CardDescription className="font-mono text-sm font-semibold tabular-nums text-primary">
                        {formatBudget(gig.budget_min, gig.budget_max, gig.pay_type)} &middot; Kuota {gig.slots} orang
                    </CardDescription>

                    {(gig.location || gig.schedule_note) && (
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                            {gig.location && (
                                <span className="inline-flex items-center gap-1.5">
                                    <MapPin className="size-3.5 text-primary" />
                                    {gig.location}
                                </span>
                            )}
                            {gig.schedule_note && (
                                <span className="inline-flex items-center gap-1.5">
                                    <CalendarClock className="size-3.5 text-primary" />
                                    {gig.schedule_note}
                                </span>
                            )}
                        </div>
                    )}

                    <CardAction className="flex flex-wrap items-center gap-2">
                        <Button asChild variant="outline" size="sm">
                            <Link href={`/gigs/${gig.id}`}>
                                <ExternalLink className="size-3.5" />
                                <span>Pratinjau Publik</span>
                            </Link>
                        </Button>
                        <Button asChild variant="ink" size="sm">
                            <Link href={`/employer/gigs/${gig.id}/edit`}>
                                <Pencil className="size-3.5" />
                                <span>Edit Lowongan</span>
                            </Link>
                        </Button>
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    className="text-destructive hover:text-destructive"
                                >
                                    <Trash2 className="size-3.5" />
                                    <span>Hapus</span>
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Hapus lowongan ini?</DialogTitle>
                                    <DialogDescription>
                                        Lowongan &ldquo;{gig.title}&rdquo; beserta data terkaitnya akan dihapus
                                        permanen. Tindakan ini tidak dapat dibatalkan.
                                    </DialogDescription>
                                </DialogHeader>
                                <DialogFooter>
                                    <DialogClose asChild>
                                        <Button type="button" variant="outline">
                                            Batal
                                        </Button>
                                    </DialogClose>
                                    <Form action={`/employer/gigs/${gig.id}`} method="delete">
                                        {({ processing }) => (
                                            <Button type="submit" variant="destructive" disabled={processing}>
                                                {processing ? 'Menghapus...' : 'Ya, Hapus Lowongan'}
                                            </Button>
                                        )}
                                    </Form>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </CardAction>
                </CardHeader>

                <CardContent className="space-y-4">
                    <Separator />
                    <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                        {gig.description}
                    </p>
                </CardContent>
            </Card>

            <section className="mt-8">
                <div className="flex items-center justify-between gap-2">
                    <h2 className="text-xl font-bold tracking-[-0.025em] text-foreground">
                        Pelamar Masuk{' '}
                        <span className="font-mono text-base font-medium tabular-nums text-muted-foreground">
                            ({applications.length})
                        </span>
                    </h2>
                </div>

                {applications.length > 0 ? (
                    <div className="mt-4 space-y-4">
                        {applications.map((app) => (
                            <ApplicantCard key={app.id} app={app} />
                        ))}
                    </div>
                ) : (
                    <Card variant="inset" className="mt-4 items-center py-10 text-center">
                        <CardContent>
                            <p className="text-sm text-muted-foreground">Belum ada pelamar untuk lowongan ini.</p>
                        </CardContent>
                    </Card>
                )}
            </section>
        </AppLayout>
    );
}
