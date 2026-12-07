import { Form, Link } from '@inertiajs/react';
import { Save } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input, InputGroup } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import type { Category, Gig, GigStatus, PayType, WorkType } from '@/types';

interface GigFormProps {
    action: string;
    method: 'post' | 'patch';
    categories: Category[];
    gig?: Gig;
    submitLabel: string;
    cancelHref: string;
}

export default function GigForm({ action, method, categories, gig, submitLabel, cancelHref }: GigFormProps) {
    const [categoryId, setCategoryId] = useState(String(gig?.category_id ?? categories[0]?.id ?? ''));
    const [workType, setWorkType] = useState<WorkType>(gig?.work_type ?? 'onsite');
    const [payType, setPayType] = useState<PayType>(gig?.pay_type ?? 'daily');
    const [status, setStatus] = useState<GigStatus>(gig?.status ?? 'open');

    return (
        <Form action={action} method={method} className="space-y-6">
            {({ errors, processing }) => (
                <>
                    <div className="space-y-2">
                        <Label htmlFor="title">
                            Judul Lowongan <span aria-hidden="true">*</span>
                        </Label>
                        <Input
                            id="title"
                            name="title"
                            type="text"
                            required
                            maxLength={160}
                            defaultValue={gig?.title ?? ''}
                            placeholder="Contoh: Barista Part-Time Weekend atau Desain Banner Promo"
                            aria-invalid={Boolean(errors.title)}
                            aria-describedby={errors.title ? 'title-error' : undefined}
                            className="h-11"
                        />
                        {errors.title && (
                            <p id="title-error" className="text-xs font-medium text-destructive">
                                {errors.title}
                            </p>
                        )}
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="category-trigger">
                                Kategori <span aria-hidden="true">*</span>
                            </Label>
                            <input type="hidden" name="category_id" value={categoryId} />
                            <Select value={categoryId} onValueChange={setCategoryId}>
                                <SelectTrigger
                                    id="category-trigger"
                                    aria-invalid={Boolean(errors.category_id)}
                                    className="h-11"
                                >
                                    <SelectValue placeholder="Pilih kategori" />
                                </SelectTrigger>
                                <SelectContent>
                                    {categories.map((cat) => (
                                        <SelectItem key={cat.id} value={String(cat.id)}>
                                            {cat.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.category_id && (
                                <p className="text-xs font-medium text-destructive">{errors.category_id}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="slots">
                                Jumlah Orang Dibutuhkan <span aria-hidden="true">*</span>
                            </Label>
                            <Input
                                id="slots"
                                name="slots"
                                type="number"
                                min={1}
                                max={100}
                                required
                                defaultValue={gig?.slots ?? 1}
                                aria-invalid={Boolean(errors.slots)}
                                className="h-11 font-mono tabular-nums"
                            />
                            {errors.slots && <p className="text-xs font-medium text-destructive">{errors.slots}</p>}
                        </div>
                    </div>

                    <fieldset className="space-y-2.5">
                        <legend className="text-sm font-medium text-foreground">
                            Tipe Kerja <span aria-hidden="true">*</span>
                        </legend>
                        <input type="hidden" name="work_type" value={workType} />
                        <RadioGroup
                            value={workType}
                            onValueChange={(value) => setWorkType(value as WorkType)}
                            className="grid gap-3 sm:grid-cols-3"
                        >
                            {[
                                { value: 'onsite', label: 'Di Lokasi (Onsite)', desc: 'Kerja fisik di tempat' },
                                { value: 'remote', label: 'Remote / Online', desc: 'Dikerjakan dari mana saja' },
                                { value: 'hybrid', label: 'Hybrid', desc: 'Gabungan lokasi & online' },
                            ].map((opt) => (
                                <label
                                    key={opt.value}
                                    htmlFor={`work-type-${opt.value}`}
                                    className={cn(
                                        'flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition-colors',
                                        workType === opt.value
                                            ? 'border-primary bg-soft/35 ring-1 ring-primary/30'
                                            : 'border-border bg-surface hover:bg-accent/50',
                                    )}
                                >
                                    <RadioGroupItem
                                        id={`work-type-${opt.value}`}
                                        value={opt.value}
                                        className="mt-0.5"
                                    />
                                    <span>
                                        <span className="block text-sm font-semibold text-foreground">{opt.label}</span>
                                        <span className="block text-xs text-muted-foreground">{opt.desc}</span>
                                    </span>
                                </label>
                            ))}
                        </RadioGroup>
                        {errors.work_type && <p className="text-xs font-medium text-destructive">{errors.work_type}</p>}
                    </fieldset>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="location">Lokasi (wajib untuk Onsite / Hybrid)</Label>
                            <Input
                                id="location"
                                name="location"
                                type="text"
                                maxLength={150}
                                defaultValue={gig?.location ?? ''}
                                placeholder="Contoh: Kemang, Jakarta Selatan"
                                aria-invalid={Boolean(errors.location)}
                                className="h-11"
                            />
                            {errors.location && (
                                <p className="text-xs font-medium text-destructive">{errors.location}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="schedule_note">Jadwal / Tenggat Waktu</Label>
                            <Input
                                id="schedule_note"
                                name="schedule_note"
                                type="text"
                                maxLength={150}
                                defaultValue={gig?.schedule_note ?? ''}
                                placeholder="Contoh: Sabtu–Minggu 09:00–17:00 atau 5 hari kerja"
                                aria-invalid={Boolean(errors.schedule_note)}
                                className="h-11"
                            />
                            {errors.schedule_note && (
                                <p className="text-xs font-medium text-destructive">{errors.schedule_note}</p>
                            )}
                        </div>
                    </div>

                    <Separator />

                    <fieldset className="space-y-2.5">
                        <legend className="text-sm font-medium text-foreground">
                            Skema Bayaran <span aria-hidden="true">*</span>
                        </legend>
                        <input type="hidden" name="pay_type" value={payType} />
                        <RadioGroup
                            value={payType}
                            onValueChange={(value) => setPayType(value as PayType)}
                            className="grid gap-3 sm:grid-cols-3"
                        >
                            {[
                                { value: 'hourly', label: 'Per Jam' },
                                { value: 'daily', label: 'Per Hari / Shift' },
                                { value: 'fixed', label: 'Borongan / Per Proyek' },
                            ].map((opt) => (
                                <label
                                    key={opt.value}
                                    htmlFor={`pay-type-${opt.value}`}
                                    className={cn(
                                        'flex cursor-pointer items-center gap-3 rounded-2xl border p-3.5 transition-colors',
                                        payType === opt.value
                                            ? 'border-primary bg-soft/35 ring-1 ring-primary/30'
                                            : 'border-border bg-surface hover:bg-accent/50',
                                    )}
                                >
                                    <RadioGroupItem id={`pay-type-${opt.value}`} value={opt.value} />
                                    <span className="text-sm font-semibold text-foreground">{opt.label}</span>
                                </label>
                            ))}
                        </RadioGroup>
                        {errors.pay_type && <p className="text-xs font-medium text-destructive">{errors.pay_type}</p>}
                    </fieldset>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="budget_min">
                                Bayaran Minimum (IDR) <span aria-hidden="true">*</span>
                            </Label>
                            <InputGroup start={<span className="font-mono text-xs font-semibold">Rp</span>}>
                                <Input
                                    id="budget_min"
                                    name="budget_min"
                                    type="number"
                                    min={10000}
                                    step={5000}
                                    required
                                    defaultValue={gig?.budget_min ?? 150000}
                                    aria-invalid={Boolean(errors.budget_min)}
                                    className="h-11 font-mono tabular-nums"
                                />
                            </InputGroup>
                            {errors.budget_min && (
                                <p className="text-xs font-medium text-destructive">{errors.budget_min}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="budget_max">Bayaran Maksimum (IDR, opsional)</Label>
                            <InputGroup start={<span className="font-mono text-xs font-semibold">Rp</span>}>
                                <Input
                                    id="budget_max"
                                    name="budget_max"
                                    type="number"
                                    min={10000}
                                    step={5000}
                                    defaultValue={gig?.budget_max ?? ''}
                                    aria-invalid={Boolean(errors.budget_max)}
                                    className="h-11 font-mono tabular-nums"
                                />
                            </InputGroup>
                            {errors.budget_max && (
                                <p className="text-xs font-medium text-destructive">{errors.budget_max}</p>
                            )}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="description">
                            Deskripsi Pekerjaan &amp; Kualifikasi <span aria-hidden="true">*</span>
                        </Label>
                        <Textarea
                            id="description"
                            name="description"
                            rows={5}
                            required
                            minLength={20}
                            maxLength={5000}
                            defaultValue={gig?.description ?? ''}
                            placeholder="Jelaskan detail pekerjaan, jam kerja atau deliverable, serta perlengkapan yang perlu disiapkan..."
                            aria-invalid={Boolean(errors.description)}
                        />
                        {errors.description && (
                            <p className="text-xs font-medium text-destructive">{errors.description}</p>
                        )}
                    </div>

                    <fieldset className="space-y-2.5">
                        <legend className="text-sm font-medium text-foreground">
                            Status Publikasi <span aria-hidden="true">*</span>
                        </legend>
                        <input type="hidden" name="status" value={status} />
                        <RadioGroup
                            value={status}
                            onValueChange={(value) => setStatus(value as GigStatus)}
                            className="grid gap-3 sm:grid-cols-3"
                        >
                            {[
                                { value: 'open', label: 'Tayangkan (Open)' },
                                { value: 'draft', label: 'Simpan Draft' },
                                { value: 'closed', label: 'Tutup Lowongan' },
                            ].map((opt) => (
                                <label
                                    key={opt.value}
                                    htmlFor={`status-${opt.value}`}
                                    className={cn(
                                        'flex cursor-pointer items-center gap-3 rounded-2xl border p-3.5 transition-colors',
                                        status === opt.value
                                            ? 'border-primary bg-soft/35 ring-1 ring-primary/30'
                                            : 'border-border bg-surface hover:bg-accent/50',
                                    )}
                                >
                                    <RadioGroupItem id={`status-${opt.value}`} value={opt.value} />
                                    <span className="text-sm font-semibold text-foreground">{opt.label}</span>
                                </label>
                            ))}
                        </RadioGroup>
                        {errors.status && <p className="text-xs font-medium text-destructive">{errors.status}</p>}
                    </fieldset>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                        <Button type="submit" size="lg" disabled={processing}>
                            <Save className="size-4" />
                            <span>{processing ? 'Menyimpan...' : submitLabel}</span>
                        </Button>
                        <Button asChild variant="outline" size="lg">
                            <Link href={cancelHref}>Batal</Link>
                        </Button>
                    </div>
                </>
            )}
        </Form>
    );
}
