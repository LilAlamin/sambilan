import { Form, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, ArrowRight, CalendarClock, MapPin, MessageSquare, Send, Trash2, Users } from 'lucide-react';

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
import { Input, InputGroup } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/AppLayout';
import {
    applicationStatusMeta,
    formatBudget,
    formatIDR,
    getEmployerDisplayName,
    type Gig,
    type GigApplication,
    gigStatusMeta,
    type SharedProps,
    workTypeLabels,
} from '@/types';

interface Props {
    gig: Gig;
    myApplication: GigApplication | null;
}

function getInitials(name: string): string {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
}

export default function Show({ gig, myApplication }: Props) {
    const { auth } = usePage<SharedProps>().props;
    const user = auth?.user ?? null;
    const isOwner = user?.id === gig.employer_id;
    const statusBadge = gigStatusMeta[gig.status];
    const myAppMeta = myApplication ? applicationStatusMeta[myApplication.status] : null;

    return (
        <AppLayout title={gig.title}>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <Button asChild variant="ghost" size="sm" className="-ml-2">
                    <Link href="/gigs">
                        <ArrowLeft className="size-4" />
                        <span>Kembali ke daftar sambilan</span>
                    </Link>
                </Button>
                {myApplication && (
                    <Button asChild variant="link" size="sm">
                        <Link href="/applications">
                            <span>Buka semua lamaran saya</span>
                            <ArrowRight className="size-3.5" />
                        </Link>
                    </Button>
                )}
            </div>

            {user && !isOwner && myApplication && myAppMeta && (
                <Card className="mb-6">
                    <CardHeader>
                        <CardTitle className="text-lg">Status Lamaranmu di Lowongan Ini</CardTitle>
                        <CardDescription>
                            Pantau tahapan seleksi dari terkirim, interview, hingga hasil akhir.
                        </CardDescription>
                        <CardAction>
                            <Badge variant={myAppMeta.badgeVariant}>{myAppMeta.label}</Badge>
                        </CardAction>
                    </CardHeader>
                    <CardContent>
                        <ApplicationProgress application={myApplication} />
                    </CardContent>
                </Card>
            )}

            <div className="grid gap-6 lg:grid-cols-3">
                <Card className="gap-6 lg:col-span-2">
                    <CardHeader className="gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="secondary">{gig.category?.name ?? 'Umum'}</Badge>
                            <Badge variant="soft">{workTypeLabels[gig.work_type]}</Badge>
                            <Badge variant={statusBadge.badgeVariant}>
                                <StatusDot
                                    tone={
                                        gig.status === 'open'
                                            ? 'brand'
                                            : gig.status === 'closed'
                                              ? 'destructive'
                                              : 'muted'
                                    }
                                />
                                {statusBadge.label}
                            </Badge>
                        </div>

                        <div>
                            <h1 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
                                {gig.title}
                            </h1>
                            <p className="mt-2 font-mono text-lg font-semibold tabular-nums text-primary sm:text-xl">
                                {formatBudget(gig.budget_min, gig.budget_max, gig.pay_type)}
                            </p>
                        </div>
                    </CardHeader>

                    <CardContent className="space-y-6">
                        <dl className="grid gap-4 rounded-2xl bg-surface p-4 text-sm ring-1 ring-border/70 sm:grid-cols-3">
                            <div className="space-y-1">
                                <dt className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground">
                                    <MapPin className="size-3.5 text-primary" />
                                    Lokasi
                                </dt>
                                <dd className="font-medium text-foreground">
                                    {gig.location ?? 'Remote (di mana saja)'}
                                </dd>
                            </div>
                            <div className="space-y-1">
                                <dt className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground">
                                    <CalendarClock className="size-3.5 text-primary" />
                                    Jadwal / Tenggat
                                </dt>
                                <dd className="font-medium text-foreground">
                                    {gig.schedule_note ?? 'Fleksibel / sesuai kesepakatan'}
                                </dd>
                            </div>
                            <div className="space-y-1">
                                <dt className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground">
                                    <Users className="size-3.5 text-primary" />
                                    Kuota &amp; Pelamar
                                </dt>
                                <dd className="font-mono font-medium tabular-nums text-foreground">
                                    {gig.slots} orang &middot; {gig.applications_count ?? 0} pelamar
                                </dd>
                            </div>
                        </dl>

                        <div className="space-y-2">
                            <h2 className="text-base font-semibold text-foreground">Deskripsi Pekerjaan</h2>
                            <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                                {gig.description}
                            </p>
                        </div>

                        {gig.employer && (
                            <>
                                <Separator />
                                <div className="flex items-start gap-3.5">
                                    <Avatar className="size-10">
                                        <AvatarFallback>
                                            {getInitials(getEmployerDisplayName(gig.employer))}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="space-y-1">
                                        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground">
                                            Tentang Pemberi Sambilan
                                        </p>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <p className="text-sm font-semibold text-foreground">
                                                {getEmployerDisplayName(gig.employer)}
                                            </p>
                                            {gig.employer.employer_profile?.business_type && (
                                                <Badge variant="soft" className="text-[11px]">
                                                    {gig.employer.employer_profile.business_type}
                                                </Badge>
                                            )}
                                        </div>
                                        {(gig.employer.employer_profile?.location ?? gig.employer.location) && (
                                            <p className="text-xs text-muted-foreground">
                                                {gig.employer.employer_profile?.location ?? gig.employer.location}
                                            </p>
                                        )}
                                        {(gig.employer.employer_profile?.description ?? gig.employer.bio) && (
                                            <p className="pt-1 text-sm leading-relaxed text-muted-foreground">
                                                {gig.employer.employer_profile?.description ?? gig.employer.bio}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </>
                        )}
                    </CardContent>
                </Card>

                <aside className="space-y-4">
                    <Card>
                        {!user && (
                            <>
                                <CardHeader>
                                    <CardTitle className="text-lg">Tertarik dengan sambilan ini?</CardTitle>
                                    <CardDescription>
                                        Masuk atau daftar akun Sambilan untuk langsung mengirim lamaran singkat.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="flex flex-col gap-2.5">
                                    <Button asChild size="lg" className="w-full">
                                        <Link href="/login">Masuk untuk Melamar</Link>
                                    </Button>
                                    <Button asChild variant="outline" size="lg" className="w-full">
                                        <Link href="/register">Daftar Akun Baru</Link>
                                    </Button>
                                </CardContent>
                            </>
                        )}

                        {user && isOwner && (
                            <>
                                <CardHeader>
                                    <CardTitle className="text-lg">Ini Lowonganmu</CardTitle>
                                    <CardDescription>
                                        Kelola detail lowongan atau tinjau kandidat yang sudah melamar dari workspace
                                        Pemberi Sambilan.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <Button asChild variant="ink" size="lg" className="w-full">
                                        <Link href={`/employer/gigs/${gig.id}`}>
                                            <span>Kelola &amp; Lihat Pelamar</span>
                                            <ArrowRight className="size-4" />
                                        </Link>
                                    </Button>
                                </CardContent>
                            </>
                        )}

                        {user && !isOwner && myApplication && (
                            <>
                                <CardHeader>
                                    <CardTitle className="text-lg">Ringkasan Lamaranmu</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="rounded-xl bg-surface p-3.5 text-sm ring-1 ring-border/70">
                                        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground">
                                            Pesan yang kamu kirim
                                        </p>
                                        <p className="mt-1.5 whitespace-pre-line text-foreground">
                                            {myApplication.cover_note}
                                        </p>
                                        {myApplication.proposed_pay && (
                                            <p className="mt-2 font-mono text-xs font-semibold tabular-nums text-primary">
                                                Tawaran bayaran: {formatIDR(myApplication.proposed_pay)}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <Form action={`/applications/${myApplication.id}/chat`} method="post">
                                            {({ processing }) => (
                                                <Button type="submit" disabled={processing} className="w-full">
                                                    <MessageSquare className="size-4" />
                                                    <span>
                                                        {processing ? 'Membuka Chat...' : 'Chat Pemberi Sambilan'}
                                                    </span>
                                                </Button>
                                            )}
                                        </Form>

                                        <Button asChild variant="ink" className="w-full">
                                            <Link href="/applications">Lihat Semua Progress Lamaran</Link>
                                        </Button>

                                        {myApplication.status === 'pending' && (
                                            <Dialog>
                                                <DialogTrigger asChild>
                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        className="w-full text-destructive hover:text-destructive"
                                                    >
                                                        <Trash2 className="size-4" />
                                                        <span>Batalkan Lamaran</span>
                                                    </Button>
                                                </DialogTrigger>
                                                <DialogContent>
                                                    <DialogHeader>
                                                        <DialogTitle>Batalkan lamaran ini?</DialogTitle>
                                                        <DialogDescription>
                                                            Lamaranmu untuk &ldquo;{gig.title}&rdquo; akan dihapus. Kamu
                                                            tetap bisa melamar lagi selama lowongan masih dibuka.
                                                        </DialogDescription>
                                                    </DialogHeader>
                                                    <DialogFooter>
                                                        <DialogClose asChild>
                                                            <Button type="button" variant="outline">
                                                                Kembali
                                                            </Button>
                                                        </DialogClose>
                                                        <Form
                                                            action={`/applications/${myApplication.id}`}
                                                            method="delete"
                                                        >
                                                            {({ processing }) => (
                                                                <Button
                                                                    type="submit"
                                                                    variant="destructive"
                                                                    disabled={processing}
                                                                >
                                                                    {processing
                                                                        ? 'Membatalkan...'
                                                                        : 'Ya, Batalkan Lamaran'}
                                                                </Button>
                                                            )}
                                                        </Form>
                                                    </DialogFooter>
                                                </DialogContent>
                                            </Dialog>
                                        )}
                                    </div>
                                </CardContent>
                            </>
                        )}

                        {user && !isOwner && !myApplication && gig.status !== 'open' && (
                            <CardHeader>
                                <CardTitle className="text-lg">Lowongan Ditutup</CardTitle>
                                <CardDescription>
                                    Lowongan ini saat ini sedang tidak menerima lamaran baru.
                                </CardDescription>
                            </CardHeader>
                        )}

                        {user && !isOwner && !myApplication && gig.status === 'open' && (
                            <>
                                <CardHeader>
                                    <CardTitle className="text-lg">Lamar Sambilan Ini</CardTitle>
                                    <CardDescription>
                                        Profilmu ({user.name}) akan otomatis dilampirkan ke pemberi sambilan.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <Form action={`/gigs/${gig.id}/applications`} method="post" className="space-y-4">
                                        {({ errors, processing }) => (
                                            <>
                                                <div className="space-y-1.5">
                                                    <Label htmlFor="cover_note">
                                                        Pesan Lamaran <span aria-hidden="true">*</span>
                                                    </Label>
                                                    <Textarea
                                                        id="cover_note"
                                                        name="cover_note"
                                                        rows={4}
                                                        required
                                                        minLength={10}
                                                        maxLength={2000}
                                                        placeholder="Halo, saya siap bekerja di jadwal tersebut dan punya pengalaman di..."
                                                        aria-invalid={Boolean(errors.cover_note)}
                                                    />
                                                    {errors.cover_note && (
                                                        <p className="text-xs font-medium text-destructive">
                                                            {errors.cover_note}
                                                        </p>
                                                    )}
                                                </div>

                                                <div className="space-y-1.5">
                                                    <Label htmlFor="proposed_pay">
                                                        Tawaran Bayaran (IDR, opsional)
                                                    </Label>
                                                    <InputGroup
                                                        start={
                                                            <span className="font-mono text-xs font-semibold">Rp</span>
                                                        }
                                                    >
                                                        <Input
                                                            id="proposed_pay"
                                                            name="proposed_pay"
                                                            type="number"
                                                            min={1000}
                                                            step={5000}
                                                            placeholder={String(gig.budget_min)}
                                                            aria-invalid={Boolean(errors.proposed_pay)}
                                                            className="font-mono tabular-nums"
                                                        />
                                                    </InputGroup>
                                                    <p className="font-mono text-[11px] tabular-nums text-muted-foreground">
                                                        Kisaran:{' '}
                                                        {formatBudget(gig.budget_min, gig.budget_max, gig.pay_type)}
                                                    </p>
                                                    {errors.proposed_pay && (
                                                        <p className="text-xs font-medium text-destructive">
                                                            {errors.proposed_pay}
                                                        </p>
                                                    )}
                                                </div>

                                                <Button
                                                    type="submit"
                                                    size="lg"
                                                    disabled={processing}
                                                    className="w-full"
                                                >
                                                    <Send className="size-4" />
                                                    <span>
                                                        {processing ? 'Mengirim Lamaran...' : 'Kirim Lamaran Sekarang'}
                                                    </span>
                                                </Button>
                                            </>
                                        )}
                                    </Form>
                                </CardContent>
                            </>
                        )}
                    </Card>
                </aside>
            </div>
        </AppLayout>
    );
}
