import { Form, Link } from '@inertiajs/react';
import {
    AlertTriangle,
    ExternalLink,
    MapPin,
    RotateCcw,
    Search,
    ShieldCheck,
    ShieldOff,
    Trash2,
    Users,
} from 'lucide-react';
import { useState } from 'react';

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
import { type Category, formatBudget, getEmployerDisplayName, type Gig, gigStatusMeta, workTypeLabels } from '@/types';

interface Props {
    gigs: Gig[];
    categories: Category[];
    filters: {
        q?: string;
        status?: string;
        category?: string;
        work_type?: string;
    };
}

export default function Index({ gigs, categories, filters }: Props) {
    const [statusFilter, setStatusFilter] = useState(filters.status ?? '');
    const [categoryFilter, setCategoryFilter] = useState(filters.category ?? '');
    const [workTypeFilter, setWorkTypeFilter] = useState(filters.work_type ?? '');

    const hasFilters = Boolean(filters.q || filters.status || filters.category || filters.work_type);

    return (
        <AdminLayout title="Moderasi Lowongan">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                    <h1 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
                        Moderasi Lowongan Sambilan
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Tinjau seluruh lowongan dari semua pemberi sambilan, turunkan (takedown) pelanggaran, atau hapus
                        spam.
                    </p>
                </div>
                <Badge variant="soft" className="font-mono">
                    {gigs.length} lowongan
                </Badge>
            </div>

            {/* Filter Bar */}
            <Card className="mt-6">
                <CardContent className="pt-5">
                    <Form action="/admin/gigs" method="get" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                        <InputGroup start={<Search />}>
                            <Input
                                name="q"
                                type="search"
                                defaultValue={filters.q ?? ''}
                                placeholder="Cari judul atau lokasi..."
                            />
                        </InputGroup>

                        <select
                            name="status"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="h-10 rounded-xl border border-input bg-white px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
                        >
                            <option value="">Semua Status</option>
                            <option value="open">Dibuka</option>
                            <option value="draft">Draft</option>
                            <option value="closed">Ditutup</option>
                            <option value="taken_down">Ditakedown Admin</option>
                        </select>

                        <select
                            name="category"
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                            className="h-10 rounded-xl border border-input bg-white px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
                        >
                            <option value="">Semua Kategori</option>
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.slug}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>

                        <select
                            name="work_type"
                            value={workTypeFilter}
                            onChange={(e) => setWorkTypeFilter(e.target.value)}
                            className="h-10 rounded-xl border border-input bg-white px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
                        >
                            <option value="">Semua Tipe Kerja</option>
                            <option value="onsite">Di Lokasi (Onsite)</option>
                            <option value="remote">Remote / Online</option>
                            <option value="hybrid">Hybrid</option>
                        </select>

                        <div className="flex gap-2">
                            <Button type="submit" className="flex-1">
                                Filter
                            </Button>
                            {hasFilters && (
                                <Button asChild type="button" variant="outline" size="icon">
                                    <Link href="/admin/gigs" aria-label="Reset filter">
                                        <RotateCcw className="size-4" />
                                    </Link>
                                </Button>
                            )}
                        </div>
                    </Form>
                </CardContent>
            </Card>

            {/* Gigs List */}
            {gigs.length > 0 ? (
                <div className="mt-5 space-y-3">
                    {gigs.map((gig) => {
                        const badge = gigStatusMeta[gig.status];
                        const isTakenDown = gig.status === 'taken_down';

                        return (
                            <Card key={gig.id} className="transition-shadow hover:shadow-raised">
                                <CardContent className="flex flex-col justify-between gap-4 py-5 lg:flex-row lg:items-center">
                                    <div className="min-w-0 flex-1 space-y-1.5">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <Badge variant={badge.badgeVariant}>{badge.label}</Badge>
                                            <Badge variant="secondary">{gig.category?.name ?? 'Umum'}</Badge>
                                            <Badge variant="outline">{workTypeLabels[gig.work_type]}</Badge>
                                        </div>

                                        <Link
                                            href={`/gigs/${gig.id}`}
                                            className="block text-base font-bold tracking-[-0.015em] text-foreground hover:text-primary"
                                        >
                                            {gig.title}
                                        </Link>

                                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                                            <span className="font-mono font-semibold text-primary">
                                                {formatBudget(gig.budget_min, gig.budget_max, gig.pay_type)}
                                            </span>
                                            <span>&middot;</span>
                                            <span>Oleh {getEmployerDisplayName(gig.employer)}</span>
                                            {gig.location && (
                                                <>
                                                    <span>&middot;</span>
                                                    <span className="inline-flex items-center gap-1">
                                                        <MapPin className="size-3" />
                                                        {gig.location}
                                                    </span>
                                                </>
                                            )}
                                            <span>&middot;</span>
                                            <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                                                <Users className="size-3" />
                                                {gig.applications_count ?? 0} pelamar
                                            </span>
                                        </div>

                                        {isTakenDown && gig.moderation_note && (
                                            <p className="mt-1.5 flex items-start gap-1.5 rounded-xl bg-destructive/10 px-3 py-1.5 text-xs text-destructive">
                                                <AlertTriangle className="mt-0.5 size-3.5 shrink-0" />
                                                <span>Catatan Takedown: {gig.moderation_note}</span>
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                                        <Button asChild variant="outline" size="sm">
                                            <Link href={`/gigs/${gig.id}`}>
                                                <ExternalLink className="size-3.5" />
                                                <span>Detail</span>
                                            </Link>
                                        </Button>

                                        {isTakenDown ? (
                                            <Form action={`/admin/gigs/${gig.id}`} method="patch">
                                                {({ processing }) => (
                                                    <>
                                                        <input type="hidden" name="status" value="open" />
                                                        <Button
                                                            type="submit"
                                                            variant="outline"
                                                            size="sm"
                                                            disabled={processing}
                                                        >
                                                            <ShieldCheck className="size-3.5" />
                                                            <span>{processing ? 'Memulihkan...' : 'Pulihkan'}</span>
                                                        </Button>
                                                    </>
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
                                                        <ShieldOff className="size-3.5" />
                                                        <span>Takedown</span>
                                                    </Button>
                                                </DialogTrigger>
                                                <DialogContent>
                                                    <DialogHeader>
                                                        <DialogTitle>Takedown lowongan ini?</DialogTitle>
                                                        <DialogDescription>
                                                            Lowongan &ldquo;{gig.title}&rdquo; akan diturunkan dari
                                                            pencarian publik dan tidak dapat dibuka kembali oleh pemberi
                                                            sambilan.
                                                        </DialogDescription>
                                                    </DialogHeader>
                                                    <Form
                                                        action={`/admin/gigs/${gig.id}`}
                                                        method="patch"
                                                        className="space-y-4"
                                                    >
                                                        {({ errors, processing }) => (
                                                            <>
                                                                <input type="hidden" name="status" value="taken_down" />
                                                                <div className="space-y-1.5">
                                                                    <Label htmlFor={`note-${gig.id}`}>
                                                                        Catatan / alasan takedown (opsional)
                                                                    </Label>
                                                                    <Textarea
                                                                        id={`note-${gig.id}`}
                                                                        name="moderation_note"
                                                                        rows={3}
                                                                        maxLength={255}
                                                                        placeholder="Contoh: Melanggar ketentuan — meminta biaya administrasi kepada pelamar."
                                                                    />
                                                                    {errors.moderation_note && (
                                                                        <p className="text-xs font-medium text-destructive">
                                                                            {errors.moderation_note}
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
                                                                            ? 'Menurunkan...'
                                                                            : 'Ya, Takedown Lowongan'}
                                                                    </Button>
                                                                </DialogFooter>
                                                            </>
                                                        )}
                                                    </Form>
                                                </DialogContent>
                                            </Dialog>
                                        )}

                                        <Dialog>
                                            <DialogTrigger asChild>
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon-sm"
                                                    className="text-destructive hover:text-destructive"
                                                    aria-label="Hapus permanen"
                                                >
                                                    <Trash2 className="size-4" />
                                                </Button>
                                            </DialogTrigger>
                                            <DialogContent>
                                                <DialogHeader>
                                                    <DialogTitle>Hapus permanen lowongan?</DialogTitle>
                                                    <DialogDescription>
                                                        Lowongan &ldquo;{gig.title}&rdquo; beserta seluruh lamaran
                                                        terkait akan dihapus permanen. Gunakan ini hanya untuk spam.
                                                    </DialogDescription>
                                                </DialogHeader>
                                                <DialogFooter>
                                                    <DialogClose asChild>
                                                        <Button type="button" variant="outline">
                                                            Batal
                                                        </Button>
                                                    </DialogClose>
                                                    <Form action={`/admin/gigs/${gig.id}`} method="delete">
                                                        {({ processing }) => (
                                                            <Button
                                                                type="submit"
                                                                variant="destructive"
                                                                disabled={processing}
                                                            >
                                                                {processing ? 'Menghapus...' : 'Ya, Hapus Permanen'}
                                                            </Button>
                                                        )}
                                                    </Form>
                                                </DialogFooter>
                                            </DialogContent>
                                        </Dialog>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            ) : (
                <Card variant="inset" className="mt-6 py-12 text-center">
                    <CardContent className="space-y-2">
                        <p className="text-sm font-semibold text-foreground">Tidak ada lowongan yang cocok.</p>
                        <p className="text-xs text-muted-foreground">Coba ubah filter pencarian di atas.</p>
                    </CardContent>
                </Card>
            )}
        </AdminLayout>
    );
}
