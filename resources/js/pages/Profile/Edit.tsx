import { Form, Link } from '@inertiajs/react';
import {
    ArrowLeftRight,
    CheckCircle2,
    Circle,
    Eye,
    FileText,
    LayoutDashboard,
    MapPin,
    Phone,
    Plus,
    RotateCcw,
    Save,
    Sparkles,
    User as UserIcon,
    X,
} from 'lucide-react';
import { type KeyboardEvent, useState } from 'react';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge, StatusDot } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input, InputGroup } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import EmployerProfileEditor from '@/components/EmployerProfileEditor';
import AppLayout from '@/layouts/AppLayout';
import type { EmployerProfile, User } from '@/types';

interface Props {
    profile: User;
    employerProfile?: EmployerProfile | null;
}

const SKILL_SUGGESTIONS = [
    'Barista',
    'Event Crew',
    'Canva',
    'Figma',
    'Copywriting',
    'Admin Chat',
    'Fotografi',
    'Excel',
    'Desain Grafis',
    'Video Editing',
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

function parseSkills(raw: string | null): string[] {
    if (!raw) {
        return [];
    }
    const seen = new Set<string>();
    const list: string[] = [];
    for (const part of raw.split(',')) {
        const trimmed = part.trim();
        const key = trimmed.toLowerCase();
        if (trimmed && !seen.has(key)) {
            seen.add(key);
            list.push(trimmed);
        }
    }
    return list;
}

export default function Edit({ profile, employerProfile = null }: Props) {
    const isEmployer = profile.active_mode === 'employer';

    if (isEmployer) {
        return <EmployerProfileEditor profile={profile} employerProfile={employerProfile} />;
    }

    return <SeekerProfileEditor profile={profile} />;
}

function SeekerProfileEditor({ profile }: { profile: User }) {
    const [name, setName] = useState(profile.name);
    const [phone, setPhone] = useState(profile.phone ?? '');
    const [location, setLocation] = useState(profile.location ?? '');
    const [skills, setSkills] = useState<string[]>(() => parseSkills(profile.skills));
    const [skillDraft, setSkillDraft] = useState('');
    const [bio, setBio] = useState(profile.bio ?? '');

    const initialSkills = parseSkills(profile.skills).join(', ');
    const currentSkillsStr = skills.join(', ');
    const isDirty =
        name !== profile.name ||
        phone !== (profile.phone ?? '') ||
        location !== (profile.location ?? '') ||
        currentSkillsStr !== initialSkills ||
        bio !== (profile.bio ?? '');

    const completenessItems = [
        { label: 'Nama lengkap / usaha', done: name.trim().length > 0 },
        { label: 'No. WhatsApp / telepon', done: phone.trim().length > 0 },
        { label: 'Kota / domisili', done: location.trim().length > 0 },
        { label: 'Minimal 1 keahlian', done: skills.length > 0 },
        { label: 'Bio singkat', done: bio.trim().length > 0 },
    ];
    const completedCount = completenessItems.filter((item) => item.done).length;
    const completenessPercent = Math.round((completedCount / completenessItems.length) * 100);

    const addSkill = (raw: string) => {
        const candidates = raw
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);
        if (candidates.length === 0) {
            return;
        }
        setSkills((prev) => {
            const existing = new Set(prev.map((s) => s.toLowerCase()));
            const next = [...prev];
            for (const item of candidates) {
                if (!existing.has(item.toLowerCase()) && next.length < 15) {
                    existing.add(item.toLowerCase());
                    next.push(item);
                }
            }
            return next;
        });
        setSkillDraft('');
    };

    const removeSkill = (target: string) => {
        setSkills((prev) => prev.filter((item) => item !== target));
    };

    const handleSkillKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            addSkill(skillDraft);
        } else if (e.key === 'Backspace' && skillDraft === '' && skills.length > 0) {
            setSkills((prev) => prev.slice(0, -1));
        }
    };

    const handleReset = () => {
        setName(profile.name);
        setPhone(profile.phone ?? '');
        setLocation(profile.location ?? '');
        setSkills(parseSkills(profile.skills));
        setSkillDraft('');
        setBio(profile.bio ?? '');
    };

    const availableSuggestions = SKILL_SUGGESTIONS.filter(
        (suggestion) => !skills.some((s) => s.toLowerCase() === suggestion.toLowerCase()),
    );
    const isEmployer = false;

    return (
        <AppLayout title="Profil Saya">
            <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                    <h1 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
                        Profil &amp; Keahlian
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Kelola identitas dan keahlianmu yang dilihat Pemberi Sambilan saat melamar atau Pelamar saat
                        kamu membuka lowongan.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <Button asChild variant="outline" size="sm">
                        <Link href={isEmployer ? '/employer/dashboard' : '/applications'}>
                            {isEmployer ? (
                                <>
                                    <LayoutDashboard className="size-3.5" />
                                    <span>Dashboard</span>
                                </>
                            ) : (
                                <>
                                    <FileText className="size-3.5" />
                                    <span>Lamaran Saya</span>
                                </>
                            )}
                        </Link>
                    </Button>
                </div>
            </div>

            <div className="grid items-start gap-6 lg:grid-cols-12">
                {/* Left Column: Live Public Profile Preview + Completeness */}
                <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-4">
                    <Card className="gap-0 overflow-hidden rounded-3xl py-0">
                        <div className="relative h-20 bg-gradient-to-r from-[#cbe7ee] via-[#dceff5] to-[#dfe6ff] px-5 pt-3.5">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 shadow-xs">
                                <Eye className="size-3 text-primary" />
                                Pratinjau Publik
                            </span>
                        </div>

                        <CardContent className="-mt-8 space-y-4 pb-6">
                            <div className="flex items-end justify-between gap-2">
                                <Avatar className="size-16 ring-4 ring-card">
                                    <AvatarFallback className="text-lg">{getInitials(name)}</AvatarFallback>
                                </Avatar>
                                <Badge variant={isEmployer ? 'highlight' : 'soft'} className="mb-1">
                                    <StatusDot className={isEmployer ? 'bg-white' : 'bg-sky-700'} />
                                    {isEmployer ? 'Pemberi Sambilan' : 'Pencari Sambilan'}
                                </Badge>
                            </div>

                            <div>
                                <h2 className="text-lg font-bold tracking-[-0.02em] text-foreground">
                                    {name.trim() || 'Nama Lengkap'}
                                </h2>
                                <p className="text-xs text-muted-foreground">{profile.email}</p>
                            </div>

                            <div className="space-y-1.5 text-xs text-muted-foreground">
                                <p className="flex items-center gap-2">
                                    <MapPin className="size-3.5 shrink-0 text-primary" />
                                    <span>{location.trim() || 'Belum mengisi domisili'}</span>
                                </p>
                                <p className="flex items-center gap-2 font-mono tabular-nums">
                                    <Phone className="size-3.5 shrink-0 text-primary" />
                                    <span>{phone.trim() || 'Belum mengisi nomor WhatsApp'}</span>
                                </p>
                            </div>

                            {bio.trim() ? (
                                <p className="rounded-2xl bg-surface p-3 text-xs leading-relaxed text-foreground ring-1 ring-border/60">
                                    {bio}
                                </p>
                            ) : (
                                <p className="rounded-2xl bg-surface p-3 text-xs italic text-muted-foreground ring-1 ring-border/60">
                                    Tulis bio singkat agar profilmu lebih meyakinkan.
                                </p>
                            )}

                            {skills.length > 0 && (
                                <div className="space-y-2">
                                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                                        Keahlian ({skills.length})
                                    </p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {skills.map((tag) => (
                                            <Badge key={tag} variant="soft" className="font-medium">
                                                {tag}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <Separator />

                            <Form action="/mode-switches" method="post">
                                {({ processing }) => (
                                    <>
                                        <input type="hidden" name="mode" value={isEmployer ? 'seeker' : 'employer'} />
                                        <Button
                                            type="submit"
                                            variant="outline"
                                            size="sm"
                                            disabled={processing}
                                            className="w-full"
                                        >
                                            <ArrowLeftRight className="size-3.5" />
                                            <span>
                                                {isEmployer
                                                    ? 'Beralih ke Mode Pencari Sambilan'
                                                    : 'Beralih ke Mode Pemberi Sambilan'}
                                            </span>
                                        </Button>
                                    </>
                                )}
                            </Form>
                        </CardContent>
                    </Card>

                    {/* Profile Completeness Meter */}
                    <Card className="gap-4 rounded-3xl">
                        <CardHeader className="gap-1">
                            <div className="flex items-center justify-between gap-2">
                                <CardTitle className="text-sm">Kelengkapan Profil</CardTitle>
                                <Badge
                                    variant={completenessPercent === 100 ? 'success' : 'warning'}
                                    className="font-mono"
                                >
                                    {completenessPercent}%
                                </Badge>
                            </div>
                            <CardDescription className="text-xs">
                                Profil yang lengkap meningkatkan peluang diterima hingga 2× lebih cepat.
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-3.5">
                            <Progress
                                value={completenessPercent}
                                aria-label="Kelengkapan profil"
                                className={
                                    completenessPercent === 100
                                        ? '[&>[data-slot=progress-indicator]]:bg-emerald-600'
                                        : undefined
                                }
                            />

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

                {/* Right Column: Structured Profile Editor Form */}
                <Card className="rounded-3xl p-1 sm:p-3 lg:col-span-8">
                    <CardHeader className="gap-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <CardTitle className="text-lg">Edit Informasi Profil</CardTitle>
                            {isDirty && <Badge variant="warning">Belum disimpan</Badge>}
                        </div>
                        <CardDescription>
                            Perubahan langsung terlihat pada kartu pratinjau di samping sebelum kamu simpan.
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <Form action="/profile" method="patch" className="space-y-6">
                            {({ errors, processing }) => (
                                <>
                                    {/* Section 1: Identity & Contact */}
                                    <div className="space-y-4">
                                        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                                            1. Identitas &amp; Kontak
                                        </p>

                                        <div className="space-y-2">
                                            <Label htmlFor="name">
                                                Nama Lengkap / Nama Usaha <span aria-hidden="true">*</span>
                                            </Label>
                                            <InputGroup start={<UserIcon />}>
                                                <Input
                                                    id="name"
                                                    name="name"
                                                    type="text"
                                                    autoComplete="name"
                                                    required
                                                    value={name}
                                                    onChange={(e) => setName(e.target.value)}
                                                    placeholder="Masukkan nama lengkap atau nama usahamu"
                                                    aria-invalid={Boolean(errors.name)}
                                                    className="h-11"
                                                />
                                            </InputGroup>
                                            {errors.name && (
                                                <p className="text-xs font-medium text-destructive">{errors.name}</p>
                                            )}
                                        </div>

                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <div className="space-y-2">
                                                <Label htmlFor="phone">No. WhatsApp / Telepon</Label>
                                                <InputGroup start={<Phone />}>
                                                    <Input
                                                        id="phone"
                                                        name="phone"
                                                        type="tel"
                                                        autoComplete="tel"
                                                        value={phone}
                                                        onChange={(e) => setPhone(e.target.value)}
                                                        placeholder="0812xxxxxxxx"
                                                        aria-invalid={Boolean(errors.phone)}
                                                        className="h-11 font-mono tabular-nums"
                                                    />
                                                </InputGroup>
                                                {errors.phone && (
                                                    <p className="text-xs font-medium text-destructive">
                                                        {errors.phone}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="space-y-2">
                                                <Label htmlFor="location">Kota / Domisili</Label>
                                                <InputGroup start={<MapPin />}>
                                                    <Input
                                                        id="location"
                                                        name="location"
                                                        type="text"
                                                        value={location}
                                                        onChange={(e) => setLocation(e.target.value)}
                                                        placeholder="Contoh: Solo, Sukoharjo, Bandung"
                                                        aria-invalid={Boolean(errors.location)}
                                                        className="h-11"
                                                    />
                                                </InputGroup>
                                                {errors.location && (
                                                    <p className="text-xs font-medium text-destructive">
                                                        {errors.location}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <Separator />

                                    {/* Section 2: Interactive Skills Tag Input */}
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between gap-2">
                                            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                                                2. Keahlian &amp; Pengalaman
                                            </p>
                                            <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                                                {skills.length} / 15 tag
                                            </span>
                                        </div>

                                        <input type="hidden" name="skills" value={currentSkillsStr} />

                                        <div className="space-y-2">
                                            <Label htmlFor="skill-input">Tambah keahlian (tekan Enter atau koma)</Label>
                                            <div className="flex gap-2">
                                                <InputGroup start={<Sparkles />} className="flex-1">
                                                    <Input
                                                        id="skill-input"
                                                        type="text"
                                                        value={skillDraft}
                                                        onChange={(e) => setSkillDraft(e.target.value)}
                                                        onKeyDown={handleSkillKeyDown}
                                                        placeholder="Ketik keahlian lalu tekan Enter..."
                                                        aria-invalid={Boolean(errors.skills)}
                                                        className="h-11"
                                                    />
                                                </InputGroup>
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    onClick={() => addSkill(skillDraft)}
                                                    disabled={!skillDraft.trim() || skills.length >= 15}
                                                    className="h-11 shrink-0"
                                                >
                                                    <Plus className="size-4" />
                                                    <span>Tambah</span>
                                                </Button>
                                            </div>

                                            {skills.length > 0 && (
                                                <div className="flex flex-wrap gap-2 rounded-2xl bg-surface p-3 ring-1 ring-border/70">
                                                    {skills.map((tag) => (
                                                        <span
                                                            key={tag}
                                                            className="inline-flex items-center gap-1.5 rounded-full bg-card py-1 pr-2 pl-3 text-xs font-semibold text-foreground shadow-xs ring-1 ring-border"
                                                        >
                                                            <span>{tag}</span>
                                                            <button
                                                                type="button"
                                                                onClick={() => removeSkill(tag)}
                                                                aria-label={`Hapus keahlian ${tag}`}
                                                                className="grid size-4 cursor-pointer place-content-center rounded-full text-muted-foreground transition hover:bg-destructive/15 hover:text-destructive"
                                                            >
                                                                <X className="size-3" />
                                                            </button>
                                                        </span>
                                                    ))}
                                                </div>
                                            )}

                                            {availableSuggestions.length > 0 && skills.length < 15 && (
                                                <div className="space-y-1.5 pt-1">
                                                    <p className="text-[11px] font-medium text-muted-foreground">
                                                        Rekomendasi cepat (klik untuk menambahkan):
                                                    </p>
                                                    <div className="flex flex-wrap gap-1.5">
                                                        {availableSuggestions.slice(0, 7).map((suggestion) => (
                                                            <button
                                                                key={suggestion}
                                                                type="button"
                                                                onClick={() => addSkill(suggestion)}
                                                                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-dashed border-border bg-card px-2.5 py-1 text-xs font-medium text-muted-foreground transition hover:border-primary hover:bg-soft/40 hover:text-foreground"
                                                            >
                                                                <Plus className="size-3" />
                                                                <span>{suggestion}</span>
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {errors.skills && (
                                                <p className="text-xs font-medium text-destructive">{errors.skills}</p>
                                            )}
                                        </div>
                                    </div>

                                    <Separator />

                                    {/* Section 3: Bio */}
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between gap-2">
                                            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                                                3. Tentang Kamu
                                            </p>
                                            <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                                                {bio.length} / 500
                                            </span>
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="bio">Bio Singkat</Label>
                                            <Textarea
                                                id="bio"
                                                name="bio"
                                                rows={4}
                                                maxLength={500}
                                                value={bio}
                                                onChange={(e) => setBio(e.target.value)}
                                                placeholder="Ceritakan singkat tentang pengalaman, bidang usaha, atau jadwal luangmu (mis. tersedia akhir pekan atau malam hari)..."
                                                aria-invalid={Boolean(errors.bio)}
                                            />
                                            {errors.bio && (
                                                <p className="text-xs font-medium text-destructive">{errors.bio}</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Footer action bar */}
                                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                                        <p className="text-xs text-muted-foreground">
                                            {isDirty
                                                ? 'Jangan lupa simpan perubahanmu sebelum berpindah halaman.'
                                                : 'Semua informasi profil sudah tersimpan.'}
                                        </p>

                                        <div className="flex flex-wrap items-center gap-2">
                                            {isDirty && (
                                                <Button type="button" variant="outline" onClick={handleReset}>
                                                    <RotateCcw className="size-4" />
                                                    <span>Batal</span>
                                                </Button>
                                            )}
                                            <Button type="submit" variant="ink" size="lg" disabled={processing}>
                                                <Save className="size-4" />
                                                <span>{processing ? 'Menyimpan...' : 'Simpan Profil'}</span>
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
