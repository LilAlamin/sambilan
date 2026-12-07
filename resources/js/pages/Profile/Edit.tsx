import { Form } from '@inertiajs/react';
import { MapPin, Phone, Save, Sparkles, User as UserIcon } from 'lucide-react';
import { useState } from 'react';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge, StatusDot } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input, InputGroup } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/AppLayout';
import type { User } from '@/types';

interface Props {
    profile: User;
}

function getInitials(name: string): string {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
}

export default function Edit({ profile }: Props) {
    const [skillsText, setSkillsText] = useState(profile.skills ?? '');
    const skillTags = skillsText
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);

    return (
        <AppLayout title="Profil Saya">
            <Card className="mx-auto max-w-2xl rounded-3xl p-1 sm:p-3">
                <CardHeader className="gap-4">
                    <div className="flex flex-wrap items-center gap-4">
                        <Avatar className="size-14">
                            <AvatarFallback className="text-base">{getInitials(profile.name)}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                                <CardTitle className="text-2xl font-bold tracking-[-0.03em]">
                                    Profil &amp; Keahlian
                                </CardTitle>
                                <Badge variant={profile.active_mode === 'employer' ? 'highlight' : 'soft'}>
                                    <StatusDot
                                        tone={profile.active_mode === 'employer' ? 'highlight' : 'brand'}
                                        className={
                                            profile.active_mode === 'employer' ? 'bg-highlight-foreground' : undefined
                                        }
                                    />
                                    {profile.active_mode === 'employer' ? 'Mode Pemberi Gig' : 'Mode Pencari Gig'}
                                </Badge>
                            </div>
                            <CardDescription>{profile.email}</CardDescription>
                        </div>
                    </div>

                    <p className="text-sm leading-relaxed text-muted-foreground">
                        Data ini dilihat oleh Pemberi Gig saat kamu melamar, maupun oleh Pelamar saat kamu memasang
                        lowongan.
                    </p>
                </CardHeader>

                <CardContent className="space-y-6">
                    <Separator />

                    <Form action="/profile" method="patch" className="space-y-5">
                        {({ errors, processing }) => (
                            <>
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
                                            defaultValue={profile.name}
                                            aria-invalid={Boolean(errors.name)}
                                            className="h-11"
                                        />
                                    </InputGroup>
                                    {errors.name && (
                                        <p className="text-xs font-medium text-destructive">{errors.name}</p>
                                    )}
                                </div>

                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label htmlFor="phone">No. WhatsApp / Telepon</Label>
                                        <InputGroup start={<Phone />}>
                                            <Input
                                                id="phone"
                                                name="phone"
                                                type="tel"
                                                autoComplete="tel"
                                                defaultValue={profile.phone ?? ''}
                                                placeholder="0812xxxxxxxx"
                                                aria-invalid={Boolean(errors.phone)}
                                                className="h-11 font-mono tabular-nums"
                                            />
                                        </InputGroup>
                                        {errors.phone && (
                                            <p className="text-xs font-medium text-destructive">{errors.phone}</p>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="location">Kota / Domisili</Label>
                                        <InputGroup start={<MapPin />}>
                                            <Input
                                                id="location"
                                                name="location"
                                                type="text"
                                                defaultValue={profile.location ?? ''}
                                                placeholder="Contoh: Bandung"
                                                aria-invalid={Boolean(errors.location)}
                                                className="h-11"
                                            />
                                        </InputGroup>
                                        {errors.location && (
                                            <p className="text-xs font-medium text-destructive">{errors.location}</p>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="skills">Keahlian / Pengalaman (pisahkan dengan koma)</Label>
                                    <InputGroup start={<Sparkles />}>
                                        <Input
                                            id="skills"
                                            name="skills"
                                            type="text"
                                            value={skillsText}
                                            onChange={(e) => setSkillsText(e.target.value)}
                                            placeholder="Contoh: Barista, Event Crew, Canva, Excel"
                                            aria-invalid={Boolean(errors.skills)}
                                            className="h-11"
                                        />
                                    </InputGroup>
                                    {skillTags.length > 0 && (
                                        <div className="flex flex-wrap gap-1.5 pt-1">
                                            {skillTags.map((tag) => (
                                                <Badge key={tag} variant="soft">
                                                    {tag}
                                                </Badge>
                                            ))}
                                        </div>
                                    )}
                                    {errors.skills && (
                                        <p className="text-xs font-medium text-destructive">{errors.skills}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="bio">Bio Singkat</Label>
                                    <Textarea
                                        id="bio"
                                        name="bio"
                                        rows={4}
                                        defaultValue={profile.bio ?? ''}
                                        placeholder="Ceritakan singkat tentang dirimu, usaha, atau ketersediaan waktumu..."
                                        aria-invalid={Boolean(errors.bio)}
                                    />
                                    {errors.bio && <p className="text-xs font-medium text-destructive">{errors.bio}</p>}
                                </div>

                                <div className="pt-1">
                                    <Button type="submit" size="lg" disabled={processing}>
                                        <Save className="size-4" />
                                        <span>{processing ? 'Menyimpan...' : 'Simpan Profil'}</span>
                                    </Button>
                                </div>
                            </>
                        )}
                    </Form>
                </CardContent>
            </Card>
        </AppLayout>
    );
}
