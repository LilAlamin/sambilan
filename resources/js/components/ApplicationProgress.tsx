import { CalendarClock, Check, CheckCircle2, Info, MapPin, X, XCircle } from 'lucide-react';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { cn } from '@/lib/utils';
import type { ApplicationStatus, GigApplication } from '@/types';

interface ApplicationProgressProps {
    application: GigApplication;
    compact?: boolean;
}

const stageIndex: Record<ApplicationStatus, number> = {
    pending: 0,
    shortlisted: 1,
    interview: 2,
    accepted: 3,
    rejected: 3,
};

export default function ApplicationProgress({ application, compact = false }: ApplicationProgressProps) {
    const status = application.status;
    const currentIdx = stageIndex[status];
    const isRejected = status === 'rejected';
    const isAccepted = status === 'accepted';
    const isPending = status === 'pending';
    const fillRatio = currentIdx / 3;

    const steps = [
        { key: 'pending', label: 'Terkirim', short: 'Terkirim' },
        { key: 'shortlisted', label: 'Shortlist', short: 'Shortlist' },
        { key: 'interview', label: 'Interview', short: 'Interview' },
        {
            key: 'result',
            label: isAccepted ? 'Diterima' : isRejected ? 'Belum Lolos' : 'Keputusan',
            short: isAccepted ? 'Diterima' : isRejected ? 'Ditolak' : 'Hasil',
        },
    ];

    const trackFillClass = isRejected
        ? 'bg-destructive'
        : isAccepted
          ? 'bg-emerald-600'
          : isPending
            ? 'bg-amber-500'
            : 'bg-primary';

    return (
        <div className="space-y-3.5">
            <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-muted-foreground">Tahapan Seleksi</span>
                    <span
                        className={cn(
                            'font-semibold tabular-nums',
                            isRejected
                                ? 'text-destructive'
                                : isAccepted
                                  ? 'text-emerald-700'
                                  : isPending
                                    ? 'text-amber-700'
                                    : 'text-primary',
                        )}
                    >
                        {isRejected
                            ? 'Proses selesai · Belum lolos'
                            : isAccepted
                              ? 'Selamat, lamaranmu diterima!'
                              : `Tahap ${currentIdx + 1} dari 4`}
                    </span>
                </div>

                {/* Connected horizontal stepper */}
                <div className="relative pt-0.5">
                    {/* Background connector rail spanning between center of first & last circle */}
                    <div
                        aria-hidden="true"
                        className="absolute top-3.5 right-[12.5%] left-[12.5%] h-0.5 rounded-full bg-border"
                    />
                    {/* Active connector rail */}
                    <div
                        aria-hidden="true"
                        className="absolute top-3.5 right-[12.5%] left-[12.5%] h-0.5 overflow-hidden rounded-full"
                    >
                        <div
                            className={cn('h-full rounded-full transition-all duration-500', trackFillClass)}
                            style={{ width: `${fillRatio * 100}%` }}
                        />
                    </div>

                    <ol aria-label="Tahapan lamaran" className="relative grid grid-cols-4 gap-2">
                        {steps.map((step, idx) => {
                            const done = idx < currentIdx || (idx === 3 && isAccepted);
                            const active = idx === currentIdx;
                            const failed = idx === 3 && isRejected;

                            let dotClass = 'border-border bg-card text-muted-foreground';
                            let labelClass = 'text-muted-foreground';

                            if (failed) {
                                dotClass = 'border-destructive bg-destructive text-destructive-foreground';
                                labelClass = 'font-semibold text-destructive';
                            } else if (done && isAccepted) {
                                dotClass = 'border-emerald-600 bg-emerald-600 text-white';
                                labelClass = 'font-medium text-emerald-800';
                            } else if (done) {
                                dotClass = 'border-primary bg-primary text-primary-foreground';
                                labelClass = 'font-medium text-foreground';
                            } else if (active) {
                                if (isPending) {
                                    dotClass = 'border-amber-500 bg-amber-500 text-white ring-4 ring-amber-500/20';
                                    labelClass = 'font-semibold text-amber-800';
                                } else {
                                    dotClass =
                                        'border-primary bg-primary text-primary-foreground ring-4 ring-primary/20';
                                    labelClass = 'font-semibold text-primary';
                                }
                            }

                            return (
                                <li
                                    key={step.key}
                                    aria-current={active ? 'step' : undefined}
                                    className="flex flex-col items-center text-center"
                                >
                                    <span
                                        className={cn(
                                            'relative z-10 inline-flex size-7 items-center justify-center rounded-full border font-mono text-xs font-bold transition-all',
                                            dotClass,
                                        )}
                                    >
                                        {failed ? (
                                            <X className="size-3.5" />
                                        ) : done ? (
                                            <Check className="size-3.5" />
                                        ) : (
                                            idx + 1
                                        )}
                                    </span>
                                    <span className={cn('mt-1.5 text-[11px] leading-tight sm:text-xs', labelClass)}>
                                        {compact ? step.short : step.label}
                                    </span>
                                </li>
                            );
                        })}
                    </ol>
                </div>
            </div>

            {status === 'interview' && (
                <Alert variant="highlight">
                    <CalendarClock />
                    <AlertTitle>Undangan Interview</AlertTitle>
                    <AlertDescription className="w-full space-y-2">
                        <dl className="space-y-1 text-sm">
                            <div>
                                <dt className="inline font-semibold text-foreground">Jadwal: </dt>
                                <dd className="inline text-muted-foreground">
                                    {application.interview_schedule ??
                                        'Menunggu konfirmasi jadwal dari pemberi sambilan'}
                                </dd>
                            </div>
                            {application.interview_location && (
                                <div className="flex items-start gap-1.5">
                                    <MapPin className="mt-0.5 size-3.5 shrink-0 text-highlight" />
                                    <dd className="break-words text-muted-foreground">
                                        {application.interview_location}
                                    </dd>
                                </div>
                            )}
                        </dl>
                        {application.employer_note && (
                            <p className="w-full rounded-lg bg-card/90 p-2.5 text-xs leading-relaxed text-foreground ring-1 ring-border/70">
                                <span className="font-semibold">Catatan Pemberi Sambilan: </span>
                                {application.employer_note}
                            </p>
                        )}
                    </AlertDescription>
                </Alert>
            )}

            {isAccepted && (
                <Alert variant="success">
                    <CheckCircle2 />
                    <AlertTitle>Selamat! Lamaranmu diterima oleh Pemberi Sambilan.</AlertTitle>
                    <AlertDescription>
                        {application.employer_note
                            ? application.employer_note
                            : 'Pemberi sambilan akan segera menghubungimu untuk briefing dan mulai kerja.'}
                    </AlertDescription>
                </Alert>
            )}

            {isRejected && (
                <Alert variant="destructive">
                    <XCircle />
                    <AlertTitle>Lamaran belum lolos untuk posisi ini.</AlertTitle>
                    {application.employer_note && (
                        <AlertDescription>Catatan: {application.employer_note}</AlertDescription>
                    )}
                </Alert>
            )}

            {!isAccepted && !isRejected && status !== 'interview' && application.employer_note && (
                <Alert variant="default">
                    <Info />
                    <AlertTitle>Catatan Pemberi Sambilan</AlertTitle>
                    <AlertDescription>{application.employer_note}</AlertDescription>
                </Alert>
            )}
        </div>
    );
}
