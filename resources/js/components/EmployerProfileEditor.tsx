import { Form, Link } from '@inertiajs/react';
import {
    ArrowLeftRight,
    Briefcase,
    Building2,
    CheckCircle2,
    Circle,
    Eye,
    Globe,
    LayoutDashboard,
    MapPin,
    Phone,
    RotateCcw,
    Save,
} from 'lucide-react';
import { useState } from 'react';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge, StatusDot } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input, InputGroup } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/AppLayout';
import type { EmployerProfile, User } from '@/types';

interface Props {
    profile: User;
    employerProfile: EmployerProfile | null;
}

const BUSINESS_TYPES = [
    'F&B / Kuliner',
    'Event Organizer',
    'UMKM / Toko',
    'Agensi / Studio Kreatif',
    'Perorangan',
    'Lainnya',
];

function getInitials(name: string): string {
    const cleaned = name.trim();
    if (!cleaned) {
        return 'U';
    }
    return cleaned
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
}

export default function EmployerProfileEditor({ profile, employerProfile }: Props) {
    const initialName = employerProfile?.business_name ?? '';
    const initialType = employerProfile?.business_type ?? '';
    const initialPhone = employerProfile?.phone ?? '';
    const initialLocation = employerProfile?.location ?? '';
    const initialWebsite = employerProfile?.website ?? '';
    const initialDescription = employerProfile?.description ?? '';

    const [businessName, setBusinessName] = useState(initialName);
    const [businessType, setBusinessType] = useState(initialType);
    const [phone, setPhone] = useState(initialPhone);
    const [location, setLocation] = useState(initialLocation);
    const [website, setWebsite] = useState(initialWebsite);
    const [description, setDescription] = useState(initialDescription);

    const isDirty =
        businessName !== initialName ||
        businessType !== initialType ||
        phone !== initialPhone ||
        location !== initialLocation ||
        website !== initialWebsite ||
        description !== initialDescription;

    const completenessItems = [
        { label: 'Nama usaha / brand', done: businessName.trim().length > 0 },
        { label: 'Bidang usaha', done: businessType.trim().length > 0 },
        { label: 'No. WhatsApp bisnis / PIC', done: phone.trim().length > 0 },
        { label: 'Lokasi / alamat usaha', done: location.trim().length > 0 },
        { label: 'Deskripsi usaha', done: description.trim().length > 0 },
    ];
    const completedCount = completenessItems.filter((item) => item.done).length;
    const completenessPercent = Math.round((completedCount / completenessItems.length) * 100);

    const handleReset = () => {
        setBusinessName(initialName);
        setBusinessType(initialType);
        setPhone(initialPhone);
        setLocation(initialLocation);
        setWebsite(initialWebsite);
        setDescription(initialDescription);
    };

    const previewName = businessName.trim() || profile.name;

    return (
        <AppLayout title="Profil Usaha">
            <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                    <h1 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
                        Profil Usaha &amp; Pemberi Sambilan
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Identitas usaha ini terpisah dari profil pencari sambilanmu dan ditampilkan kepada pelamar di
                        setiap lowongan yang kamu buka.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <Button asChild variant="outline" size="sm">
                        <Link href="/employer/dashboard">
                            <LayoutDashboard className="size-3.5" />
                            <span>Dashboard</span>
                        </Link>
                    </Button>
                </div>
            </div>

            <div className="grid items-start gap-6 lg:grid-cols-12">
                {/* Left Column: Live Employer Card Preview + Completeness */}
                <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-4">
                    <Card className="gap-0 overflow-hidden rounded-3xl py-0">
                        <div className="relative h-20 bg-gradient-to-r from-[#dfe6ff] via-[#e4ecff] to-[#cbe7ee] px-5 pt-3.5">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 shadow-xs">
                                <Eye className="size-3 text-primary" />
                                Pratinjau Pelamar
                            </span>
                        </div>

                        <CardContent className="-mt-8 space-y-4 pb-6">
                            <div className="flex items-end justify-between gap-2">
                                <Avatar className="size-16 ring-4 ring-card">
                                    <AvatarFallback className="text-lg">{getInitials(previewName)}</AvatarFallback>
                                </Avatar>
                                <Badge variant="highlight" className="mb-1">
                                    <StatusDot className="bg-white" />
                                    Pemberi Sambilan
                                </Badge>
                            </div>

                            <div>
                                <h2 className="text-lg font-bold tracking-[-0.02em] text-foreground">{previewName}</h2>
                                <p className="text-xs text-muted-foreground">
                                    PIC: {profile.name} &middot; {profile.email}
                                </p>
                                {businessType.trim() && (
                                    <div className="mt-2">
                                        <Badge variant="soft" className="text-[11px]">
                                            <Briefcase className="size-3" />
                                            {businessType.trim()}
                                        </Badge>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-1.5 text-xs text-muted-foreground">
                                <p className="flex items-center gap-2">
                                    <MapPin className="size-3.5 shrink-0 text-primary" />
                                    <span className="truncate">{location.trim() || 'Lokasi usaha belum diisi'}</span>
                                </p>
                                <p className="flex items-center gap-2">
                                    <Phone className="size-3.5 shrink-0 text-primary" />
                                    <span className="font-mono tabular-nums">
                                        {phone.trim() || 'No. WhatsApp bisnis belum diisi'}
                                    </span>
                                </p>
                                {website.trim() && (
                                    <p className="flex items-center gap-2">
                                        <Globe className="size-3.5 shrink-0 text-primary" />
                                        <span className="truncate">{website.trim()}</span>
                                    </p>
                                )}
                            </div>

                            <div className="rounded-2xl bg-surface p-3.5 text-xs leading-relaxed text-muted-foreground ring-1 ring-border/70">
                                {description.trim()
                                    ? description.trim()
                                    : 'Tambahkan deskripsi usaha agar pelamar lebih percaya dan paham lingkungan kerja tempatmu.'}
                            </div>

                            <Form action="/mode-switches" method="post">
                                {({ processing }) => (
                                    <>
                                        <input type="hidden" name="mode" value="seeker" />
                                        <Button
                                            type="submit"
                                            variant="outline"
                                            size="sm"
                                            disabled={processing}
                                            className="w-full"
                                        >
                                            <ArrowLeftRight className="size-3.5" />
                                            <span>Beralih ke Mode Pencari Sambilan</span>
                                        </Button>
                                    </>
                                )}
                            </Form>
                        </CardContent>
                    </Card>

                    {/* Employer Profile Completeness Meter */}
                    <Card className="gap-4 rounded-3xl">
                        <CardHeader className="gap-1">
                            <div className="flex items-center justify-between gap-2">
                                <CardTitle className="text-sm font-semibold">Kelengkapan Profil Usaha</CardTitle>
                                <Badge variant={completenessPercent === 100 ? 'success' : 'soft'}>
                                    {completenessPercent}%
                                </Badge>
                            </div>
                            <CardDescription className="text-xs">
                                Profil usaha yang jelas meningkatkan kepercayaan dan jumlah pelamar berkualitas.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3.5">
                            <Progress value={completenessPercent} />
                            <ul className="space-y-2 text-xs">
                                {completenessItems.map((item) => (
                                    <li key={item.label} className="flex items-center gap-2">
                                        {item.done ? (
                                            <CheckCircle2 className="size-3.5 shrink-0 text-emerald-600" />
                                        ) : (
                                            <Circle className="size-3.5 shrink-0 text-muted-foreground/50" />
                                        )}
                                        <span
                                            className={
                                                item.done ? 'font-medium text-foreground' : 'text-muted-foreground'
                                            }
                                        >
                                            {item.label}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </aside>

                {/* Right Column: Employer Profile Edit Form */}
                <Card className="rounded-3xl p-1 sm:p-2 lg:col-span-8">
                    <CardHeader>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <CardTitle className="text-xl font-bold tracking-[-0.02em]">
                                    Edit Informasi Usaha
                                </CardTitle>
                                <CardDescription>
                                    Perubahan langsung terlihat pada kartu pratinjau pelamar sebelum kamu simpan.
                                </CardDescription>
                            </div>
                            {isDirty && (
                                <Badge variant="warning" className="text-[11px]">
                                    Belum disimpan
                                </Badge>
                            )}
                        </div>
                    </CardHeader>

                    <CardContent>
                        <Form action="/employer/profile" method="patch" className="space-y-6">
                            {({ errors, processing }) => (
                                <>
                                    {/* Section 1: Business Identity */}
                                    <section className="space-y-4">
                                        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                                            1. Identitas Usaha &amp; Kontak PIC
                                        </p>

                                        <div className="space-y-1.5">
                                            <Label htmlFor="business_name">
                                                Nama Usaha / Brand <span className="text-destructive">*</span>
                                            </Label>
                                            <InputGroup start={<Building2 />}>
                                                <Input
                                                    id="business_name"
                                                    name="business_name"
                                                    type="text"
                                                    required
                                                    value={businessName}
                                                    onChange={(e) => setBusinessName(e.target.value)}
                                                    placeholder="Contoh: Kopi Senja Kemang atau Nama Perorangan"
                                                    aria-invalid={Boolean(errors.business_name)}
                                                />
                                            </InputGroup>
                                            {errors.business_name && (
                                                <p className="text-xs font-medium text-destructive">
                                                    {errors.business_name}
                                                </p>
                                            )}
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="business_type">Bidang Usaha</Label>
                                            <InputGroup start={<Briefcase />}>
                                                <Input
                                                    id="business_type"
                                                    name="business_type"
                                                    type="text"
                                                    value={businessType}
                                                    onChange={(e) => setBusinessType(e.target.value)}
                                                    placeholder="Contoh: F&B / Kuliner, Event Organizer, UMKM..."
                                                    aria-invalid={Boolean(errors.business_type)}
                                                />
                                            </InputGroup>
                                            <div className="flex flex-wrap gap-1.5 pt-0.5">
                                                {BUSINESS_TYPES.map((type) => (
                                                    <button
                                                        key={type}
                                                        type="button"
                                                        onClick={() => setBusinessType(type)}
                                                        className={`cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                                                            businessType === type
                                                                ? 'border-primary bg-primary/10 text-primary'
                                                                : 'border-border bg-white text-muted-foreground hover:border-primary/40 hover:text-foreground'
                                                        }`}
                                                    >
                                                        {type}
                                                    </button>
                                                ))}
                                            </div>
                                            {errors.business_type && (
                                                <p className="text-xs font-medium text-destructive">
                                                    {errors.business_type}
                                                </p>
                                            )}
                                        </div>

                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <div className="space-y-1.5">
                                                <Label htmlFor="employer_phone">No. WhatsApp Bisnis / PIC</Label>
                                                <InputGroup start={<Phone />}>
                                                    <Input
                                                        id="employer_phone"
                                                        name="phone"
                                                        type="text"
                                                        value={phone}
                                                        onChange={(e) => setPhone(e.target.value)}
                                                        placeholder="08xxxxxxxxxx"
                                                        aria-invalid={Boolean(errors.phone)}
                                                    />
                                                </InputGroup>
                                                {errors.phone && (
                                                    <p className="text-xs font-medium text-destructive">
                                                        {errors.phone}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="space-y-1.5">
                                                <Label htmlFor="employer_location">Lokasi / Alamat Usaha</Label>
                                                <InputGroup start={<MapPin />}>
                                                    <Input
                                                        id="employer_location"
                                                        name="location"
                                                        type="text"
                                                        value={location}
                                                        onChange={(e) => setLocation(e.target.value)}
                                                        placeholder="Contoh: Laweyan, Surakarta"
                                                        aria-invalid={Boolean(errors.location)}
                                                    />
                                                </InputGroup>
                                                {errors.location && (
                                                    <p className="text-xs font-medium text-destructive">
                                                        {errors.location}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="space-y-1.5">
                                            <Label htmlFor="website">Website / Instagram (opsional)</Label>
                                            <InputGroup start={<Globe />}>
                                                <Input
                                                    id="website"
                                                    name="website"
                                                    type="text"
                                                    value={website}
                                                    onChange={(e) => setWebsite(e.target.value)}
                                                    placeholder="https://instagram.com/usahamu"
                                                    aria-invalid={Boolean(errors.website)}
                                                />
                                            </InputGroup>
                                            {errors.website && (
                                                <p className="text-xs font-medium text-destructive">{errors.website}</p>
                                            )}
                                        </div>
                                    </section>

                                    <Separator />

                                    {/* Section 2: Business Description */}
                                    <section className="space-y-2">
                                        <div className="flex items-center justify-between gap-2">
                                            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                                                2. Tentang Usaha
                                            </p>
                                            <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                                                {description.length} / 1000
                                            </span>
                                        </div>

                                        <div className="space-y-1.5">
                                            <Label htmlFor="description">Deskripsi Usaha &amp; Lingkungan Kerja</Label>
                                            <Textarea
                                                id="description"
                                                name="description"
                                                rows={4}
                                                maxLength={1000}
                                                value={description}
                                                onChange={(e) => setDescription(e.target.value)}
                                                placeholder="Ceritakan secara singkat jenis usaha, jam operasional, atau budaya kerja tim kamu..."
                                                aria-invalid={Boolean(errors.description)}
                                            />
                                            {errors.description && (
                                                <p className="text-xs font-medium text-destructive">
                                                    {errors.description}
                                                </p>
                                            )}
                                        </div>
                                    </section>

                                    {/* Sticky-feel Action Bar */}
                                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                                        <p className="text-xs text-muted-foreground">
                                            {isDirty
                                                ? 'Kamu memiliki perubahan profil usaha yang belum disimpan.'
                                                : 'Semua informasi profil usaha sudah tersimpan.'}
                                        </p>

                                        <div className="flex items-center gap-2">
                                            {isDirty && (
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={handleReset}
                                                    disabled={processing}
                                                >
                                                    <RotateCcw className="size-3.5" />
                                                    <span>Reset</span>
                                                </Button>
                                            )}
                                            <Button type="submit" variant="ink" size="lg" disabled={processing}>
                                                <Save className="size-4" />
                                                <span>{processing ? 'Menyimpan...' : 'Simpan Profil Usaha'}</span>
                                            </Button>
                                        </div>
                                    </div>
                                </>
                            )}
                        </Form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
