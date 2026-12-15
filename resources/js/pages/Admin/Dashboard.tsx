import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    Briefcase,
    CheckCircle2,
    FileText,
    FolderKanban,
    MessageSquare,
    ShieldAlert,
    Users,
} from 'lucide-react';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge, StatusDot } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout';
import { type Category, formatBudget, getEmployerDisplayName, type Gig, gigStatusMeta, type User } from '@/types';

interface Props {
    stats: {
        total_users: number;
        suspended_users: number;
        open_gigs: number;
        taken_down_gigs: number;
        total_applications: number;
        accepted_applications: number;
        total_categories: number;
        total_conversations: number;
    };
    categories: Category[];
    recentGigs: Gig[];
    recentUsers: User[];
}

const kindLabels: Record<string, string> = {
    local: 'Lokal / Onsite',
    digital: 'Digital / Remote',
    both: 'Keduanya',
};

function getInitials(name: string): string {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
}

export default function Dashboard({ stats, categories, recentGigs, recentUsers }: Props) {
    const acceptanceRate =
        stats.total_applications > 0 ? Math.round((stats.accepted_applications / stats.total_applications) * 100) : 0;

    const maxCategoryCount = Math.max(1, ...categories.map((cat) => cat.gigs_count ?? 0));

    return (
        <AdminLayout title="Overview Platform">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="space-y-1.5">
                    <Badge variant="soft">
                        <StatusDot tone="brand" />
                        Super Admin Console
                    </Badge>
                    <h1 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
                        Kesehatan Marketplace Sambilan
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Pantau pertumbuhan pengguna, moderasi lowongan, dan performa kategori secara terpusat.
                    </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                    <Button asChild variant="outline">
                        <Link href="/admin/users">Kelola Pengguna</Link>
                    </Button>
                    <Button asChild>
                        <Link href="/admin/gigs">Moderasi Lowongan</Link>
                    </Button>
                </div>
            </div>

            {/* 6 KPI Cards */}
            <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <Link href="/admin/users" className="group block rounded-3xl">
                    <Card className="h-full gap-2 py-5 transition-all group-hover:-translate-y-0.5 group-hover:shadow-raised">
                        <CardHeader>
                            <CardDescription className="font-mono text-[11px] uppercase tracking-[0.06em]">
                                Total Pengguna
                            </CardDescription>
                            <CardAction>
                                <Users className="size-4 text-primary" />
                            </CardAction>
                        </CardHeader>
                        <CardContent>
                            <p className="font-mono text-3xl font-bold tabular-nums text-foreground">
                                {stats.total_users}
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                                {stats.suspended_users > 0
                                    ? `${stats.suspended_users} akun sedang dibekukan`
                                    : 'Semua akun aktif'}
                            </p>
                        </CardContent>
                    </Card>
                </Link>

                <Link href="/admin/gigs" className="group block rounded-3xl">
                    <Card className="h-full gap-2 py-5 transition-all group-hover:-translate-y-0.5 group-hover:shadow-raised">
                        <CardHeader>
                            <CardDescription className="font-mono text-[11px] uppercase tracking-[0.06em]">
                                Lowongan Terbuka
                            </CardDescription>
                            <CardAction>
                                <Briefcase className="size-4 text-primary" />
                            </CardAction>
                        </CardHeader>
                        <CardContent>
                            <p className="font-mono text-3xl font-bold tabular-nums text-primary">{stats.open_gigs}</p>
                            <p className="mt-1 text-xs text-muted-foreground">
                                {stats.taken_down_gigs > 0
                                    ? `${stats.taken_down_gigs} lowongan ditakedown`
                                    : 'Tidak ada takedown aktif'}
                            </p>
                        </CardContent>
                    </Card>
                </Link>

                <Card className="h-full gap-2 py-5">
                    <CardHeader>
                        <CardDescription className="font-mono text-[11px] uppercase tracking-[0.06em]">
                            Total Lamaran
                        </CardDescription>
                        <CardAction>
                            <FileText className="size-4 text-muted-foreground" />
                        </CardAction>
                    </CardHeader>
                    <CardContent>
                        <p className="font-mono text-3xl font-bold tabular-nums text-foreground">
                            {stats.total_applications}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">Total pengajuan kerja sambilan</p>
                    </CardContent>
                </Card>

                <Card className="h-full gap-2 py-5">
                    <CardHeader>
                        <CardDescription className="font-mono text-[11px] uppercase tracking-[0.06em]">
                            Lamaran Diterima
                        </CardDescription>
                        <CardAction>
                            <CheckCircle2 className="size-4 text-emerald-600" />
                        </CardAction>
                    </CardHeader>
                    <CardContent>
                        <p className="font-mono text-3xl font-bold tabular-nums text-emerald-600">
                            {stats.accepted_applications}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">Acceptance rate {acceptanceRate}%</p>
                    </CardContent>
                </Card>

                <Link href="/admin/categories" className="group block rounded-3xl">
                    <Card className="h-full gap-2 py-5 transition-all group-hover:-translate-y-0.5 group-hover:shadow-raised">
                        <CardHeader>
                            <CardDescription className="font-mono text-[11px] uppercase tracking-[0.06em]">
                                Master Kategori
                            </CardDescription>
                            <CardAction>
                                <FolderKanban className="size-4 text-primary" />
                            </CardAction>
                        </CardHeader>
                        <CardContent>
                            <p className="font-mono text-3xl font-bold tabular-nums text-foreground">
                                {stats.total_categories}
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">Klik untuk tambah atau edit kategori</p>
                        </CardContent>
                    </Card>
                </Link>

                <Card className="h-full gap-2 py-5">
                    <CardHeader>
                        <CardDescription className="font-mono text-[11px] uppercase tracking-[0.06em]">
                            Ruang Chat Aktif
                        </CardDescription>
                        <CardAction>
                            <MessageSquare className="size-4 text-muted-foreground" />
                        </CardAction>
                    </CardHeader>
                    <CardContent>
                        <p className="font-mono text-3xl font-bold tabular-nums text-foreground">
                            {stats.total_conversations}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">Interaksi langsung pencari &amp; pemberi</p>
                    </CardContent>
                </Card>
            </section>

            {/* Category Distribution */}
            <Card className="mt-6">
                <CardHeader>
                    <CardTitle className="text-lg">Distribusi Lowongan per Kategori</CardTitle>
                    <CardDescription>Kategori paling aktif di platform Sambilan.</CardDescription>
                    <CardAction>
                        <Button asChild variant="link" size="sm" className="px-0">
                            <Link href="/admin/categories">
                                <span>Kelola Kategori</span>
                                <ArrowRight className="size-3.5" />
                            </Link>
                        </Button>
                    </CardAction>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-3 sm:grid-cols-2">
                        {categories.map((cat) => {
                            const count = cat.gigs_count ?? 0;
                            const pct = Math.round((count / maxCategoryCount) * 100);
                            return (
                                <div
                                    key={cat.id}
                                    className="space-y-1.5 rounded-2xl bg-surface p-3.5 ring-1 ring-border/70"
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="truncate text-sm font-semibold text-foreground">
                                            {cat.name}
                                        </span>
                                        <div className="flex shrink-0 items-center gap-2">
                                            <Badge variant="outline" className="text-[10px]">
                                                {kindLabels[cat.kind] ?? cat.kind}
                                            </Badge>
                                            <span className="font-mono text-xs font-bold tabular-nums text-primary">
                                                {count}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-border/60">
                                        <div
                                            className="h-full rounded-full bg-primary transition-all"
                                            style={{ width: `${Math.max(count > 0 ? 8 : 0, pct)}%` }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>

            {/* Recent Gigs & Recent Users */}
            <section className="mt-6 grid gap-6 lg:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Lowongan Terbaru</CardTitle>
                        <CardDescription>5 lowongan sambilan terakhir yang dibuat.</CardDescription>
                        <CardAction>
                            <Button asChild variant="link" size="sm" className="px-0">
                                <Link href="/admin/gigs">
                                    <span>Semua</span>
                                    <ArrowRight className="size-3.5" />
                                </Link>
                            </Button>
                        </CardAction>
                    </CardHeader>
                    <CardContent>
                        <ul className="divide-y divide-border">
                            {recentGigs.map((gig) => {
                                const badge = gigStatusMeta[gig.status];
                                return (
                                    <li key={gig.id} className="flex items-start justify-between gap-3 py-3 first:pt-0">
                                        <div className="min-w-0 space-y-0.5">
                                            <Link
                                                href={`/gigs/${gig.id}`}
                                                className="block truncate text-sm font-semibold text-foreground hover:text-primary"
                                            >
                                                {gig.title}
                                            </Link>
                                            <p className="truncate text-xs text-muted-foreground">
                                                {getEmployerDisplayName(gig.employer)} &middot;{' '}
                                                {formatBudget(gig.budget_min, gig.budget_max, gig.pay_type)}
                                            </p>
                                        </div>
                                        <Badge variant={badge.badgeVariant} className="shrink-0">
                                            {badge.label}
                                        </Badge>
                                    </li>
                                );
                            })}
                        </ul>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Pengguna Terbaru</CardTitle>
                        <CardDescription>5 akun terakhir yang terdaftar di platform.</CardDescription>
                        <CardAction>
                            <Button asChild variant="link" size="sm" className="px-0">
                                <Link href="/admin/users">
                                    <span>Semua</span>
                                    <ArrowRight className="size-3.5" />
                                </Link>
                            </Button>
                        </CardAction>
                    </CardHeader>
                    <CardContent>
                        <ul className="divide-y divide-border">
                            {recentUsers.map((u) => (
                                <li key={u.id} className="flex items-center justify-between gap-3 py-3 first:pt-0">
                                    <div className="flex min-w-0 items-center gap-3">
                                        <Avatar className="size-9 shrink-0">
                                            <AvatarFallback>{getInitials(u.name)}</AvatarFallback>
                                        </Avatar>
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-semibold text-foreground">{u.name}</p>
                                            <p className="truncate text-xs text-muted-foreground">{u.email}</p>
                                        </div>
                                    </div>
                                    <div className="flex shrink-0 items-center gap-1.5">
                                        {u.suspended_at ? (
                                            <Badge variant="destructive">
                                                <ShieldAlert className="size-3" />
                                                Dibekukan
                                            </Badge>
                                        ) : u.role === 'super_admin' ? (
                                            <Badge variant="highlight">Super Admin</Badge>
                                        ) : (
                                            <Badge variant="soft">
                                                {u.active_mode === 'employer' ? 'Pemberi' : 'Pencari'}
                                            </Badge>
                                        )}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </section>
        </AdminLayout>
    );
}

