import { Form, usePage } from '@inertiajs/react';
import { Briefcase, FolderKanban, Pencil, Plus, Trash2 } from 'lucide-react';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AdminLayout from '@/layouts/AdminLayout';
import type { Category, SharedProps } from '@/types';

interface Props {
    categories: Category[];
}

const kindLabels: Record<string, string> = {
    local: 'Lokal / Onsite',
    digital: 'Digital / Remote',
    both: 'Keduanya (Lokal & Remote)',
};

export default function Index({ categories }: Props) {
    const pageErrors = usePage<SharedProps>().props.errors as Record<string, string> | undefined;
    const [createOpen, setCreateOpen] = useState(false);

    return (
        <AdminLayout title="Master Kategori">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                    <h1 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
                        Master Kategori Sambilan
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Kelola kategori pekerjaan sambilan yang tampil di filter publik dan form pemasangan lowongan.
                    </p>
                </div>

                <Dialog open={createOpen} onOpenChange={setCreateOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="size-4" />
                            <span>Tambah Kategori</span>
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Tambah Kategori Baru</DialogTitle>
                            <DialogDescription>
                                Slug URL akan dibuat otomatis dari nama kategori yang kamu masukkan.
                            </DialogDescription>
                        </DialogHeader>
                        <Form
                            action="/admin/categories"
                            method="post"
                            onSuccess={() => setCreateOpen(false)}
                            className="space-y-4"
                        >
                            {({ errors, processing }) => (
                                <>
                                    <div className="space-y-1.5">
                                        <Label htmlFor="create-name">Nama Kategori</Label>
                                        <Input
                                            id="create-name"
                                            name="name"
                                            required
                                            placeholder="Contoh: MC & Host Live"
                                        />
                                        {errors.name && (
                                            <p className="text-xs font-medium text-destructive">{errors.name}</p>
                                        )}
                                    </div>

                                    <div className="space-y-1.5">
                                        <Label htmlFor="create-kind">Tipe Pekerjaan</Label>
                                        <select
                                            id="create-kind"
                                            name="kind"
                                            defaultValue="both"
                                            className="h-10 w-full rounded-xl border border-input bg-white px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
                                        >
                                            <option value="local">Lokal / Onsite</option>
                                            <option value="digital">Digital / Remote</option>
                                            <option value="both">Keduanya (Lokal &amp; Remote)</option>
                                        </select>
                                        {errors.kind && (
                                            <p className="text-xs font-medium text-destructive">{errors.kind}</p>
                                        )}
                                    </div>

                                    <DialogFooter>
                                        <DialogClose asChild>
                                            <Button type="button" variant="outline">
                                                Batal
                                            </Button>
                                        </DialogClose>
                                        <Button type="submit" disabled={processing}>
                                            {processing ? 'Menyimpan...' : 'Simpan Kategori'}
                                        </Button>
                                    </DialogFooter>
                                </>
                            )}
                        </Form>
                    </DialogContent>
                </Dialog>
            </div>

            {pageErrors?.category && (
                <div className="mt-5 rounded-2xl bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive ring-1 ring-destructive/20">
                    {pageErrors.category}
                </div>
            )}

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {categories.map((cat) => {
                    const gigsCount = cat.gigs_count ?? 0;

                    return (
                        <Card key={cat.id} className="transition-shadow hover:shadow-raised">
                            <CardContent className="flex items-start justify-between gap-3 py-5">
                                <div className="min-w-0 space-y-1.5">
                                    <div className="flex items-center gap-2">
                                        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-xl bg-soft text-primary">
                                            <FolderKanban className="size-4" />
                                        </span>
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-bold text-foreground">{cat.name}</p>
                                            <p className="truncate font-mono text-[11px] text-muted-foreground">
                                                /{cat.slug}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2 pt-1">
                                        <Badge variant="outline" className="text-[11px]">
                                            {kindLabels[cat.kind] ?? cat.kind}
                                        </Badge>
                                        <Badge variant="soft" className="font-mono text-[11px]">
                                            <Briefcase className="size-3" />
                                            {gigsCount} lowongan
                                        </Badge>
                                    </div>
                                </div>

                                <div className="flex shrink-0 items-center gap-1">
                                    <EditCategoryDialog category={cat} />

                                    <Dialog>
                                        <DialogTrigger asChild>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon-sm"
                                                className="text-destructive hover:text-destructive"
                                                aria-label={`Hapus ${cat.name}`}
                                            >
                                                <Trash2 className="size-4" />
                                            </Button>
                                        </DialogTrigger>
                                        <DialogContent>
                                            <DialogHeader>
                                                <DialogTitle>Hapus kategori &ldquo;{cat.name}&rdquo;?</DialogTitle>
                                                <DialogDescription>
                                                    {gigsCount > 0
                                                        ? `Kategori ini masih dipakai oleh ${gigsCount} lowongan dan akan ditolak saat dihapus.`
                                                        : 'Kategori ini belum memiliki lowongan dan dapat dihapus dengan aman.'}
                                                </DialogDescription>
                                            </DialogHeader>
                                            <DialogFooter>
                                                <DialogClose asChild>
                                                    <Button type="button" variant="outline">
                                                        Batal
                                                    </Button>
                                                </DialogClose>
                                                <Form action={`/admin/categories/${cat.id}`} method="delete">
                                                    {({ processing }) => (
                                                        <Button
                                                            type="submit"
                                                            variant="destructive"
                                                            disabled={processing}
                                                        >
                                                            {processing ? 'Menghapus...' : 'Ya, Hapus'}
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
        </AdminLayout>
    );
}

function EditCategoryDialog({ category }: { category: Category }) {
    const [open, setOpen] = useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button type="button" variant="ghost" size="icon-sm" aria-label={`Edit ${category.name}`}>
                    <Pencil className="size-4" />
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Edit Kategori</DialogTitle>
                    <DialogDescription>Perbarui nama atau tipe pekerjaan kategori ini.</DialogDescription>
                </DialogHeader>
                <Form
                    action={`/admin/categories/${category.id}`}
                    method="patch"
                    onSuccess={() => setOpen(false)}
                    className="space-y-4"
                >
                    {({ errors, processing }) => (
                        <>
                            <div className="space-y-1.5">
                                <Label htmlFor={`edit-name-${category.id}`}>Nama Kategori</Label>
                                <Input
                                    id={`edit-name-${category.id}`}
                                    name="name"
                                    required
                                    defaultValue={category.name}
                                />
                                {errors.name && <p className="text-xs font-medium text-destructive">{errors.name}</p>}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor={`edit-kind-${category.id}`}>Tipe Pekerjaan</Label>
                                <select
                                    id={`edit-kind-${category.id}`}
                                    name="kind"
                                    defaultValue={category.kind}
                                    className="h-10 w-full rounded-xl border border-input bg-white px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
                                >
                                    <option value="local">Lokal / Onsite</option>
                                    <option value="digital">Digital / Remote</option>
                                    <option value="both">Keduanya (Lokal &amp; Remote)</option>
                                </select>
                                {errors.kind && <p className="text-xs font-medium text-destructive">{errors.kind}</p>}
                            </div>

                            <DialogFooter>
                                <DialogClose asChild>
                                    <Button type="button" variant="outline">
                                        Batal
                                    </Button>
                                </DialogClose>
                                <Button type="submit" disabled={processing}>
                                    {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                                </Button>
                            </DialogFooter>
                        </>
                    )}
                </Form>
            </DialogContent>
        </Dialog>
    );
}

