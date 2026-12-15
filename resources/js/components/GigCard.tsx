import { Link } from '@inertiajs/react';
import { ArrowRight, CalendarClock, MapPin, Users } from 'lucide-react';

import { Badge, StatusDot } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
    type ApplicationStatus,
    applicationStatusMeta,
    formatBudget,
    getEmployerDisplayName,
    type Gig,
    workTypeLabels,
} from '@/types';

interface GigCardProps {
    gig: Gig;
    href?: string;
    applicationStatus?: ApplicationStatus;
}

export default function GigCard({ gig, href, applicationStatus }: GigCardProps) {
    const target = href ?? `/gigs/${gig.id}`;
    const appBadge = applicationStatus ? applicationStatusMeta[applicationStatus] : null;
    const workVariant = gig.work_type === 'remote' ? 'soft' : gig.work_type === 'hybrid' ? 'warning' : 'outline';

    return (
        <Card className="h-full justify-between gap-4 transition-shadow duration-200 hover:shadow-raised">
            <div className="flex flex-1 flex-col gap-3">
                <CardHeader className="gap-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge variant="secondary">{gig.category?.name ?? 'Umum'}</Badge>
                        <Badge variant={workVariant}>{workTypeLabels[gig.work_type]}</Badge>
                    </div>

                    {appBadge && (
                        <div>
                            <Badge variant={appBadge.badgeVariant}>
                                <StatusDot
                                    tone={
                                        applicationStatus === 'rejected'
                                            ? 'destructive'
                                            : applicationStatus === 'pending'
                                              ? 'highlight'
                                              : 'brand'
                                    }
                                    className={applicationStatus === 'pending' ? 'bg-highlight-foreground' : undefined}
                                />
                                Sudah Dilamar &middot; {appBadge.label}
                            </Badge>
                        </div>
                    )}

                    <CardTitle className="line-clamp-2 min-h-[2.75rem] text-base leading-snug">
                        <Link
                            href={target}
                            className="rounded-sm outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
                        >
                            {gig.title}
                        </Link>
                    </CardTitle>

                    <p className="font-mono text-sm font-semibold tabular-nums text-primary">
                        {formatBudget(gig.budget_min, gig.budget_max, gig.pay_type)}
                    </p>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col gap-3">
                    <p className="line-clamp-2 min-h-[2.625rem] text-sm leading-relaxed text-muted-foreground">
                        {gig.description}
                    </p>

                    <div className="mt-auto space-y-3">
                        <Separator />

                        <div className="space-y-1.5 text-xs text-muted-foreground">
                            <div className="flex items-center justify-between gap-2">
                                <span className="inline-flex min-w-0 items-center gap-1.5">
                                    <MapPin className="size-3.5 shrink-0 text-primary" />
                                    <span className="truncate">{gig.location ?? 'Bisa dikerjakan dari mana saja'}</span>
                                </span>
                                <span className="inline-flex shrink-0 items-center gap-1 font-mono tabular-nums">
                                    <Users className="size-3.5 shrink-0" />
                                    {gig.slots} orang
                                </span>
                            </div>

                            <p className="inline-flex min-h-4 w-full items-center gap-1.5">
                                <CalendarClock className="size-3.5 shrink-0" />
                                <span className="truncate">{gig.schedule_note ?? 'Jadwal fleksibel'}</span>
                            </p>

                            <div className="flex items-center justify-between pt-0.5 text-[11px]">
                                <span className="truncate">Oleh {getEmployerDisplayName(gig.employer)}</span>
                                {typeof gig.applications_count === 'number' && (
                                    <span className="shrink-0 font-mono tabular-nums">
                                        {gig.applications_count} pelamar
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </CardContent>
            </div>

            <CardFooter>
                <Button asChild variant={appBadge ? 'soft' : 'ink'} className="w-full">
                    <Link href={target}>
                        <span>{appBadge ? 'Cek Progress Lamaran' : 'Lihat Detail & Lamar'}</span>
                        <ArrowRight className="size-4" />
                    </Link>
                </Button>
            </CardFooter>
        </Card>
    );
}
