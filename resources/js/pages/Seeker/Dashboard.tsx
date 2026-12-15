import { Form, Link, usePage } from '@inertiajs/react';
import {
    ArrowLeftRight,
    ArrowRight,
    Briefcase,
    CalendarClock,
    CheckCircle2,
    Circle,
    Compass,
    ExternalLink,
    FileText,
    MapPin,
    MessageSquare,
    Search,
    Sparkles,
    User as UserIcon,
} from 'lucide-react';

import GigCard from '@/components/GigCard';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge, StatusDot } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import AppLayout from '@/layouts/AppLayout';
import { cn } from '@/lib/utils';
import {
    type ApplicationStatus,
    applicationStatusMeta,
    type Conversation,
    formatBudget,
    getEmployerDisplayName,
    type Gig,
    type GigApplication,
    type SharedProps,
    type User,
} from '@/types';

interface Stats {
    total_applications: number;
    active_applications: number;
    interview_count: number;
    accepted_count: number;
    open_gigs_count: number;
}

interface Props {
    stats: Stats;
    upcomingInterviews: GigApplication[];
    recentApplications: GigApplication[];
    recommendedGigs: Gig[];
    recentConversations: Conversation[];
}

function getInitials(name: string): string {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
}

function getFirstName(name: string): string {
    return name.trim().split(/\s+/)[0] || name;
}

function getStagePercent(status: ApplicationStatus): number {
    switch (status) {
        case 'pending':
            return 25;
        case 'shortlisted':
            return 50;
        case 'interview':
            return 75;
        case 'accepted':
            return 100;
        case 'rejected':
            return 100;
    }
}

function getProfileChecks(user: User) {
    const skillsCount = (user.skills ?? '')
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean).length;

    const checks = [
        { key: 'name', label: 'Nama lengkap', done: user.name.trim().length > 0 },
        { key: 'phone', label: 'No. WhatsApp / telepon', done: (user.phone ?? '').trim().length > 0 },
        { key: 'location', label: 'Kota / domisili', done: (user.location ?? '').trim().length > 0 },
        { key: 'skills', label: 'Minimal 1 keahlian', done: skillsCount > 0 },
        { key: 'bio', label: 'Bio singkat', done: (user.bio ?? '').trim().length >= 15 },
    ];

    const completed = checks.filter((item) => item.done).length;
    const percent = Math.round((completed / checks.length) * 100);

    return { checks, completed, total: checks.length, percent };
}

function getCounterpartName(conversation: Conversation, currentUserId: number): string {
    const other = conversation.participants?.find((p) => p.user_id !== currentUserId);
    return other?.user?.name ?? conversation.gig_application?.gig?.employer?.name ?? 'Pemberi Sambilan';
}

export default function Dashboard({
    stats,
    upcomingInterviews,
    recentApplications,
    recommendedGigs,
    recentConversations,
}: Props) {
    const page = usePage<SharedProps>();
    const user = page.props.auth?.user;

    if (!user) {
        return null;
    }

    const firstName = getFirstName(user.name);
    const profile = getProfileChecks(user);

    const subtitle =
        stats.interview_count > 0
            ? `Kamu punya ${stats.interview_count} jadwal interview yang sedang berlangsung. Siapkan diri dan cek pesan dari pemberi sambilan.`
            : stats.active_applications > 0
              ? `${stats.active_applications} lamaran sedang diproses. Sambil menunggu, jelajahi ${stats.open_gigs_count} lowongan aktif lainnya.`
              : `Ada ${stats.open_gigs_count} lowongan kerja sambilan terbuka hari ini. Temukan kerja fleksibel yang cocok dengan keahlianmu.`;

    return (
        <AppLayout title="Beranda Pencari Sambilan">
            {/* Greeting & Primary Actions */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="space-y-1.5">
                    <Badge variant="soft">
                        <StatusDot tone="brand" />
                        Beranda Pencari Sambilan
                    </Badge>
                    <h1 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
                        Halo, {firstName}!
                    </h1>
                    <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">{subtitle}</p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                    <Button asChild variant="outline">
                        <Link href="/profile">
                            <UserIcon className="size-4" />
                            <span>{profile.percent < 100 ? 'Lengkapi Profil' : 'Profil Saya'}</span>
                        </Link>
                    </Button>
                    <Button asChild>
                        <Link href="/gigs">
                            <Search className="size-4" />
                            <span>Cari Sambilan</span>
                        </Link>
                    </Button>
                </div>
            </div>

            {/* 4-Card KPI Strip */}
            <section aria-label="Ringkasan aktivitas" className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <Link
                    href="/applications"
                    className="group block rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    <Card
                        variant="brand"
                        className="h-full gap-2 py-5 shadow-panel transition-transform duration-200 group-hover:-translate-y-0.5"
                    >
                        <CardHeader>
                            <CardDescription className="font-mono text-[11px] uppercase tracking-[0.06em]">
                                Lamaran Aktif
                            </CardDescription>
                            <CardAction>
                                <FileText className="size-4 text-brand-foreground/80" />
                            </CardAction>
                        </CardHeader>
                        <CardContent>
                            <p className="font-mono text-3xl font-bold tabular-nums text-brand-foreground">
                                {stats.active_applications}
                            </p>
                            <p className="mt-1 text-xs text-brand-foreground/80">
                                dari {stats.total_applications} total lamaran
                            </p>
                        </CardContent>
                    </Card>
                </Link>

                <Link
                    href="/applications"
                    className="group block rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    <Card
                        className={cn(
                            'h-full gap-2 py-5 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-raised',
                            stats.interview_count > 0 && 'ring-primary/40',
                        )}
                    >
                        <CardHeader>
                            <CardDescription className="font-mono text-[11px] uppercase tracking-[0.06em]">
                                Jadwal Interview
                            </CardDescription>
                            <CardAction>
                                {stats.interview_count > 0 ? (
                                    <Badge variant="highlight">Aktif</Badge>
                                ) : (
                                    <CalendarClock className="size-4 text-muted-foreground" />
                                )}
                            </CardAction>
                        </CardHeader>
                        <CardContent>
                            <p
                                className={cn(
                                    'font-mono text-3xl font-bold tabular-nums',
                                    stats.interview_count > 0 ? 'text-primary' : 'text-foreground',
                                )}
                            >
                                {stats.interview_count}
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                                {stats.interview_count > 0 ? 'Cek jadwal & chat pemberi sambilan' : 'Belum ada jadwal'}
                            </p>
                        </CardContent>
                    </Card>
                </Link>

                <Link
                    href="/applications"
                    className="group block rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    <Card className="h-full gap-2 py-5 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-raised">
                        <CardHeader>
                            <CardDescription className="font-mono text-[11px] uppercase tracking-[0.06em]">
                                Sambilan Diterima
                            </CardDescription>
                            <CardAction>
                                <CheckCircle2
                                    className={cn(
                                        'size-4',
                                        stats.accepted_count > 0 ? 'text-emerald-600' : 'text-muted-foreground',
                                    )}
                                />
                            </CardAction>
                        </CardHeader>
                        <CardContent>
                            <p
                                className={cn(
                                    'font-mono text-3xl font-bold tabular-nums',
                                    stats.accepted_count > 0 ? 'text-emerald-600' : 'text-foreground',
                                )}
                            >
                                {stats.accepted_count}
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                                {stats.accepted_count > 0 ? 'Selamat! Siap mulai kerja' : 'Terus kirim lamaran terbaik'}
                            </p>
                        </CardContent>
                    </Card>
                </Link>

                <Link
                    href="/gigs"
                    className="group block rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    <Card className="h-full gap-2 py-5 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-raised">
                        <CardHeader>
                            <CardDescription className="font-mono text-[11px] uppercase tracking-[0.06em]">
                                Lowongan Terbuka
                            </CardDescription>
                            <CardAction>
                                <Compass className="size-4 text-primary" />
                            </CardAction>
                        </CardHeader>
                        <CardContent>
                            <p className="font-mono text-3xl font-bold tabular-nums text-foreground">
                                {stats.open_gigs_count}
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">Soloraya &amp; Remote se-Indonesia</p>
                        </CardContent>
                    </Card>
                </Link>
            </section>

            {/* Actionable Upcoming Interview Spotlight */}
            {upcomingInterviews.length > 0 && (
                <section aria-label="Jadwal interview mendatang" className="mt-6">
                    <Card className="border-primary/20 bg-gradient-to-r from-[#eef5ff] via-white to-white ring-1 ring-primary/20">
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <Badge variant="highlight">
                                    <CalendarClock className="size-3" />
                                    Tahap Interview
                                </Badge>
                            </div>
                            <CardTitle className="mt-1 text-lg">Jadwal Interview Kamu</CardTitle>
                            <CardDescription>
                                Konfirmasi kehadiran dan koordinasi detail pelaksanaan lewat chat.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-3 md:grid-cols-2">
                                {upcomingInterviews.map((app) => (
                                    <div
                                        key={app.id}
                                        className="flex flex-col justify-between gap-3 rounded-2xl bg-white p-4 ring-1 ring-border"
                                    >
                                        <div className="space-y-1.5">
                                            <div className="flex items-start justify-between gap-2">
                                                <Link
                                                    href={app.gig ? `/gigs/${app.gig.id}` : '/applications'}
                                                    className="line-clamp-1 text-sm font-semibold text-foreground hover:text-primary"
                                                >
                                                    {app.gig?.title ?? 'Lowongan'}
                                                </Link>
                                                <Badge variant="secondary" className="shrink-0">
                                                    {app.gig?.category?.name ?? 'Umum'}
                                                </Badge>
                                            </div>
                                            <p className="text-xs text-muted-foreground">
                                                Oleh {getEmployerDisplayName(app.gig?.employer)}
                                            </p>
                                            <div className="space-y-1 pt-1 text-xs text-foreground">
                                                {app.interview_schedule && (
                                                    <p className="flex items-center gap-1.5 font-medium">
                                                        <CalendarClock className="size-3.5 shrink-0 text-primary" />
                                                        <span>{app.interview_schedule}</span>
                                                    </p>
                                                )}
                                                {app.interview_location && (
                                                    <p className="flex items-center gap-1.5 text-muted-foreground">
                                                        <MapPin className="size-3.5 shrink-0 text-primary" />
                                                        <span>{app.interview_location}</span>
                                                    </p>
                                                )}
                                                {app.employer_note && (
                                                    <p className="line-clamp-2 rounded-xl bg-surface px-2.5 py-1.5 text-[11px] text-muted-foreground">
                                                        &ldquo;{app.employer_note}&rdquo;
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap items-center gap-2 pt-1">
                                            <Form action={`/applications/${app.id}/chat`} method="post">
                                                {({ processing }) => (
                                                    <Button type="submit" size="sm" disabled={processing}>
                                                        <MessageSquare className="size-3.5" />
                                                        <span>Chat Pemberi Sambilan</span>
                                                    </Button>
                                                )}
                                            </Form>
                                            {app.gig && (
                                                <Button asChild variant="outline" size="sm">
                                                    <Link href={`/gigs/${app.gig.id}`}>
                                                        <span>Detail</span>
                                                        <ExternalLink className="size-3" />
                                                    </Link>
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </section>
            )}

            {/* Main 2-Column Content */}
            <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
                {/* Left Main Column */}
                <div className="space-y-6 lg:col-span-8">
                    {/* Recent Applications */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Progress Lamaran Terbaru</CardTitle>
                            <CardDescription>
                                Pantau status seleksi terbarumu tanpa perlu membuka satu per satu.
                            </CardDescription>
                            <CardAction>
                                <Button asChild variant="link" size="sm" className="px-0">
                                    <Link href="/applications">
                                        <span>Lihat semua</span>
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
                                        const stagePct = getStagePercent(app.status);
                                        const highlightChat = app.status === 'interview' || app.status === 'accepted';

                                        return (
                                            <li key={app.id} className="py-4 first:pt-0 last:pb-0">
                                                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                                                    <div className="min-w-0 flex-1 space-y-1.5">
                                                        <div className="flex flex-wrap items-center gap-2">
                                                            <Badge variant={badge.badgeVariant}>{badge.label}</Badge>
                                                            {app.gig?.category && (
                                                                <Badge variant="secondary">
                                                                    {app.gig.category.name}
                                                                </Badge>
                                                            )}
                                                        </div>

                                                        <Link
                                                            href={app.gig ? `/gigs/${app.gig.id}` : '/applications'}
                                                            className="block truncate text-sm font-semibold text-foreground transition-colors hover:text-primary sm:text-[15px]"
                                                        >
                                                            {app.gig?.title ?? 'Lowongan'}
                                                        </Link>

                                                        <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
                                                            {app.gig && (
                                                                <span className="font-mono font-semibold tabular-nums text-primary">
                                                                    {formatBudget(
                                                                        app.gig.budget_min,
                                                                        app.gig.budget_max,
                                                                        app.gig.pay_type,
                                                                    )}
                                                                </span>
                                                            )}
                                                            <span>&middot;</span>
                                                            <span>{getEmployerDisplayName(app.gig?.employer)}</span>
                                                        </p>

                                                        {app.status !== 'rejected' && (
                                                            <div className="flex items-center gap-2.5 pt-1">
                                                                <Progress
                                                                    value={stagePct}
                                                                    className={cn(
                                                                        'h-1.5 max-w-44',
                                                                        app.status === 'accepted' &&
                                                                            '[&_[data-slot=progress-indicator]]:bg-emerald-500',
                                                                        app.status === 'pending' &&
                                                                            '[&_[data-slot=progress-indicator]]:bg-amber-500',
                                                                    )}
                                                                />
                                                                <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                                                                    {stagePct}%
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>

                                                    <div className="flex shrink-0 items-center gap-2">
                                                        <Form action={`/applications/${app.id}/chat`} method="post">
                                                            {({ processing }) => (
                                                                <Button
                                                                    type="submit"
                                                                    variant={highlightChat ? 'default' : 'outline'}
                                                                    size="sm"
                                                                    disabled={processing}
                                                                >
                                                                    <MessageSquare className="size-3.5" />
                                                                    <span>Chat</span>
                                                                </Button>
                                                            )}
                                                        </Form>
                                                        <Button asChild variant="ghost" size="sm">
                                                            <Link href="/applications">Detail</Link>
                                                        </Button>
                                                    </div>
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>
                            ) : (
                                <div className="flex flex-col items-center gap-3 rounded-2xl bg-surface px-6 py-8 text-center ring-1 ring-border/70">
                                    <div className="grid size-11 place-content-center rounded-2xl bg-soft text-soft-foreground">
                                        <Sparkles className="size-5" />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-sm font-semibold text-foreground">
                                            Belum ada lamaran yang dikirim
                                        </p>
                                        <p className="max-w-sm text-xs text-muted-foreground">
                                            Mulai lamar kerja sambilan pertamamu untuk memantau tahapan seleksi, jadwal
                                            interview, dan chat langsung di sini.
                                        </p>
                                    </div>
                                    <Button asChild size="sm" className="mt-1">
                                        <Link href="/gigs">
                                            <Compass className="size-4" />
                                            <span>Jelajahi Lowongan</span>
                                        </Link>
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Recommended Open Gigs */}
                    <section aria-label="Rekomendasi sambilan" className="space-y-4">
                        <div className="flex items-end justify-between gap-3">
                            <div>
                                <h2 className="text-lg font-bold tracking-[-0.02em] text-foreground">
                                    Rekomendasi Sambilan Untukmu
                                </h2>
                                <p className="text-sm text-muted-foreground">
                                    Lowongan terbaru yang belum kamu lamar di Soloraya maupun remote.
                                </p>
                            </div>
                            <Button asChild variant="link" size="sm" className="shrink-0 px-0">
                                <Link href="/gigs">
                                    <span>Jelajahi semua</span>
                                    <ArrowRight className="size-3.5" />
                                </Link>
                            </Button>
                        </div>

                        {recommendedGigs.length > 0 ? (
                            <div className="grid gap-4 sm:grid-cols-2">
                                {recommendedGigs.map((gig) => (
                                    <GigCard key={gig.id} gig={gig} />
                                ))}
                            </div>
                        ) : (
                            <Card className="py-8 text-center">
                                <CardContent className="space-y-3">
                                    <p className="text-sm font-medium text-foreground">
                                        Semua lowongan terbaru sudah kamu lamar atau belum ada lowongan baru.
                                    </p>
                                    <Button asChild variant="outline" size="sm">
                                        <Link href="/gigs">Buka Halaman Cari Sambilan</Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        )}
                    </section>
                </div>

                {/* Right Sidebar Column */}
                <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
                    {/* Profile Completeness Card */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between gap-2">
                                <CardTitle className="text-base">Kelengkapan Profil</CardTitle>
                                <Badge variant={profile.percent === 100 ? 'success' : 'soft'}>{profile.percent}%</Badge>
                            </div>
                            <CardDescription>
                                {profile.percent === 100
                                    ? 'Profilmu lengkap dan siap menarik perhatian pemberi sambilan.'
                                    : 'Profil yang lengkap memperbesar peluang diterima lebih cepat.'}
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            <Progress
                                value={profile.percent}
                                className={cn(
                                    profile.percent === 100 && '[&_[data-slot=progress-indicator]]:bg-emerald-500',
                                )}
                            />

                            <ul className="space-y-2 text-xs">
                                {profile.checks.map((item) => (
                                    <li
                                        key={item.key}
                                        className={cn(
                                            'flex items-center gap-2',
                                            item.done
                                                ? 'text-muted-foreground line-through'
                                                : 'font-medium text-foreground',
                                        )}
                                    >
                                        {item.done ? (
                                            <CheckCircle2 className="size-3.5 shrink-0 text-emerald-600" />
                                        ) : (
                                            <Circle className="size-3.5 shrink-0 text-muted-foreground/60" />
                                        )}
                                        <span>{item.label}</span>
                                    </li>
                                ))}
                            </ul>

                            <Button
                                asChild
                                variant={profile.percent < 100 ? 'default' : 'outline'}
                                size="sm"
                                className="w-full"
                            >
                                <Link href="/profile">
                                    <span>
                                        {profile.percent < 100
                                            ? 'Lengkapi Profil Sekarang'
                                            : 'Kelola Profil & Keahlian'}
                                    </span>
                                    <ArrowRight className="size-3.5" />
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Recent Chat Conversations */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Chat Terbaru</CardTitle>
                            <CardDescription>Obrolan aktif dengan pemberi sambilan.</CardDescription>
                            <CardAction>
                                <Button asChild variant="link" size="sm" className="px-0">
                                    <Link href="/chat">
                                        <span>Semua</span>
                                        <ArrowRight className="size-3.5" />
                                    </Link>
                                </Button>
                            </CardAction>
                        </CardHeader>

                        <CardContent>
                            {recentConversations.length > 0 ? (
                                <ul className="divide-y divide-border">
                                    {recentConversations.map((conv) => {
                                        const counterpart = getCounterpartName(conv, user.id);
                                        const lastMsg = conv.messages?.[0];
                                        return (
                                            <li key={conv.id} className="py-3 first:pt-0 last:pb-0">
                                                <Link
                                                    href={`/chat/${conv.id}`}
                                                    className="group flex items-start gap-3 rounded-xl p-1 -m-1 transition-colors hover:bg-surface"
                                                >
                                                    <Avatar className="mt-0.5 size-8 shrink-0">
                                                        <AvatarFallback>{getInitials(counterpart)}</AvatarFallback>
                                                    </Avatar>
                                                    <div className="min-w-0 flex-1">
                                                        <p className="truncate text-xs font-semibold text-foreground group-hover:text-primary">
                                                            {counterpart}
                                                        </p>
                                                        {conv.gig_application?.gig?.title && (
                                                            <p className="truncate text-[11px] font-medium text-primary/90">
                                                                {conv.gig_application.gig.title}
                                                            </p>
                                                        )}
                                                        <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                                                            {lastMsg ? lastMsg.body : 'Belum ada pesan. Mulai obrolan.'}
                                                        </p>
                                                    </div>
                                                </Link>
                                            </li>
                                        );
                                    })}
                                </ul>
                            ) : (
                                <div className="rounded-2xl bg-surface p-4 text-center text-xs text-muted-foreground ring-1 ring-border/70">
                                    Belum ada percakapan. Kirim lamaran terlebih dahulu untuk mulai chat dengan pemberi
                                    sambilan.
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Dual-Mode Switch Card */}
                    <Card className="bg-surface/80">
                        <CardHeader className="gap-1.5">
                            <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                                <Briefcase className="size-3.5" />
                                <span>Satu Akun, Dua Mode</span>
                            </div>
                            <CardTitle className="text-base">Butuh bantuan di usahamu?</CardTitle>
                            <CardDescription>
                                Beralih ke Mode Pemberi Sambilan kapan saja untuk pasang lowongan sambilan tanpa buat
                                akun baru.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Form action="/mode-switches" method="post">
                                {({ processing }) => (
                                    <>
                                        <input type="hidden" name="mode" value="employer" />
                                        <Button
                                            type="submit"
                                            variant="outline"
                                            size="sm"
                                            className="w-full bg-white"
                                            disabled={processing}
                                        >
                                            <ArrowLeftRight className="size-3.5" />
                                            <span>Beralih ke Mode Pemberi Sambilan</span>
                                        </Button>
                                    </>
                                )}
                            </Form>
                        </CardContent>
                    </Card>
                </aside>
            </div>
        </AppLayout>
    );
}
