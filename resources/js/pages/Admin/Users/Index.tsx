import { Form, Link, usePage } from '@inertiajs/react';
import {
    Briefcase,
    FileText,
    MapPin,
    RotateCcw,
    Search,
    ShieldAlert,
    ShieldCheck,
    UserCheck,
    UserX,
} from 'lucide-react';
import { useState } from 'react';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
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
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AdminLayout from '@/layouts/AdminLayout';
import type { SharedProps, User } from '@/types';

interface Props {
    users: User[];
    filters: {
        q?: string;
        status?: string;
        role?: string;
    };
}

function getInitials(name: string): string {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
}

export default function Index({ users, filters }: Props) {
    const currentUser = usePage<SharedProps>().props.auth?.user;
    const [statusFilter, setStatusFilter] = useState(filters.status ?? '');
    const [roleFilter, setRoleFilter] = useState(filters.role ?? '');

    const hasFilters = Boolean(filters.q || filters.status || filters.role);

    return (
        <AdminLayout title="Manajemen Pengguna">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                    <h1 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
                        Manajemen Pengguna
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Pantau aktivitas akun, status mode kerja, dan bekukan akun yang melanggar aturan platform.
                    </p>
                </div>
                <Badge variant="soft" className="font-mono">
                    {users.length} pengguna
                </Badge>
            </div>

            {/* Filter Bar */}
            <Card className="mt-6">
                <CardContent className="pt-5">
                    <Form action="/admin/users" method="get" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        <div className="lg:col-span-2">
                            <InputGroup start={<Search />}>
                                <Input
                                    name="q"
                                    type="search"
                                    defaultValue={filters.q ?? ''}
                                    placeholder="Cari nama, email, atau domisili..."
                                />
                            </InputGroup>
                        </div>

                        <select
                            name="status"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="h-10 rounded-xl border border-input bg-white px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
                        >
                            <option value="">Semua Status</option>
                            <option value="active">Aktif</option>
                            <option value="suspended">Dibekukan</option>
                        </select>

                        <div className="flex gap-2">
                            <select
                                name="role"
                                value={roleFilter}
                                onChange={(e) => setRoleFilter(e.target.value)}
                                className="h-10 flex-1 rounded-xl border border-input bg-white px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
                            >
                                <option value="">Semua Role</option>
                                <option value="user">Pengguna Biasa</option>
                                <option value="super_admin">Super Admin</option>
                            </select>
                            <Button type="submit">Filter</Button>
                            {hasFilters && (
                                <Button asChild type="button" variant="outline" size="icon">
                                    <Link href="/admin/users" aria-label="Reset filter">
                                        <RotateCcw className="size-4" />
                                    </Link>
                                </Button>
                            )}
                        </div>
                    </Form>
                </CardContent>
            </Card>

            {/* User List */}
            {users.length > 0 ? (
                <div className="mt-5 space-y-3">
                    {users.map((u) => {
                        const isSelf = currentUser?.id === u.id;
                        const isAdmin = u.role === 'super_admin';
                        const isSuspended = Boolean(u.suspended_at);

                        return (
                            <Card key={u.id} className="transition-shadow hover:shadow-raised">
                                <CardContent className="flex flex-col justify-between gap-4 py-5 md:flex-row md:items-center">
                                    <div className="flex min-w-0 items-start gap-3.5">
                                        <Avatar className="mt-0.5 size-11 shrink-0">
                                            <AvatarFallback>{getInitials(u.name)}</AvatarFallback>
                                        </Avatar>
                                        <div className="min-w-0 space-y-1">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <p className="text-sm font-bold text-foreground">{u.name}</p>
                                                {isAdmin ? (
                                                    <Badge variant="highlight">
                                                        <ShieldCheck className="size-3" />
                                                        Super Admin
                                                    </Badge>
                                                ) : (
                                                    <Badge variant="soft">
                                                        {u.active_mode === 'employer'
                                                            ? 'Pemberi Sambilan'
                                                            : 'Pencari Sambilan'}
                                                    </Badge>
                                                )}
                                                {isSuspended ? (
                                                    <Badge variant="destructive">
                                                        <ShieldAlert className="size-3" />
                                                        Dibekukan
                                                    </Badge>
                                                ) : (
                                                    <Badge variant="success">Aktif</Badge>
                                                )}
                                            </div>

                                            <p className="truncate text-xs text-muted-foreground">
                                                {u.email}
                                                {u.employer_profile?.business_name && (
                                                    <span>
                                                        {' '}
                                                        &middot; Usaha:{' '}
                                                        <strong className="font-semibold text-foreground">
                                                            {u.employer_profile.business_name}
                                                        </strong>
                                                    </span>
                                                )}
                                            </p>

                                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-xs text-muted-foreground">
                                                {u.location && (
                                                    <span className="inline-flex items-center gap-1">
                                                        <MapPin className="size-3" />
                                                        {u.location}
                                                    </span>
                                                )}
                                                <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                                                    <Briefcase className="size-3" />
                                                    {u.posted_gigs_count ?? 0} lowongan
                                                </span>
                                                <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                                                    <FileText className="size-3" />
                                                    {u.applications_count ?? 0} lamaran
                                                </span>
                                            </div>

                                            {isSuspended && u.suspended_reason && (
                                                <p className="mt-1.5 rounded-xl bg-destructive/10 px-3 py-1.5 text-xs text-destructive">
                                                    Alasan pembekuan: {u.suspended_reason}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex shrink-0 items-center gap-2">
                                        {isSelf || isAdmin ? (
                                            <span className="text-xs text-muted-foreground">
                                                {isSelf ? 'Akun kamu' : 'Dilindungi'}
                                            </span>
                                        ) : isSuspended ? (
                                            <Form action={`/admin/users/${u.id}/suspension`} method="delete">
                                                {({ processing }) => (
                                                    <Button
                                                        type="submit"
                                                        variant="outline"
                                                        size="sm"
                                                        disabled={processing}
                                                    >
                                                        <UserCheck className="size-3.5" />
                                                        <span>
                                                            {processing ? 'Mengaktifkan...' : 'Aktifkan Kembali'}
                                                        </span>
                                                    </Button>
                                                )}
                                            </Form>
                                        ) : (
                                            <Dialog>
                                                <DialogTrigger asChild>
                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        size="sm"
                                                        className="text-destructive hover:text-destructive"
                                                    >
                                                        <UserX className="size-3.5" />
                                                        <span>Bekukan Akun</span>
                                                    </Button>
                                                </DialogTrigger>
                                                <DialogContent>
                                                    <DialogHeader>
                                                        <DialogTitle>Bekukan akun {u.name}?</DialogTitle>
                                                        <DialogDescription>
                                                            Akun yang dibekukan tidak dapat login dan semua lowongan
                                                            aktif miliknya akan otomatis disembunyikan dari publik.
                                                        </DialogDescription>
                                                    </DialogHeader>
                                                    <Form
                                                        action={`/admin/users/${u.id}/suspension`}
                                                        method="post"
                                                        className="space-y-4"
                                                    >
                                                        {({ errors, processing }) => (
                                                            <>
                                                                <div className="space-y-1.5">
                                                                    <Label htmlFor={`reason-${u.id}`}>
                                                                        Alasan pembekuan (opsional)
                                                                    </Label>
                                                                    <Textarea
                                                                        id={`reason-${u.id}`}
                                                                        name="reason"
                                                                        rows={3}
                                                                        maxLength={255}
                                                                        placeholder="Contoh: Lowongan terindikasi memungut biaya pendaftaran."
                                                                    />
                                                                    {errors.reason && (
                                                                        <p className="text-xs font-medium text-destructive">
                                                                            {errors.reason}
                                                                        </p>
                                                                    )}
                                                                </div>
                                                                <DialogFooter>
                                                                    <DialogClose asChild>
                                                                        <Button type="button" variant="outline">
                                                                            Batal
                                                                        </Button>
                                                                    </DialogClose>
                                                                    <Button
                                                                        type="submit"
                                                                        variant="destructive"
                                                                        disabled={processing}
                                                                    >
                                                                        {processing
                                                                            ? 'Membekukan...'
                                                                            : 'Ya, Bekukan Akun'}
                                                                    </Button>
                                                                </DialogFooter>
                                                            </>
                                                        )}
                                                    </Form>
                                                </DialogContent>
                                            </Dialog>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            ) : (
                <Card variant="inset" className="mt-6 py-12 text-center">
                    <CardContent className="space-y-2">
                        <p className="text-sm font-semibold text-foreground">Tidak ada pengguna yang cocok.</p>
                        <p className="text-xs text-muted-foreground">Coba ubah kata kunci atau reset filter.</p>
                    </CardContent>
                </Card>
            )}
        </AdminLayout>
    );
}
