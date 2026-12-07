import { CalendarClock, Check, CheckCircle2, Info, MapPin, X, XCircle } from 'lucide-react';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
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

const stagePercent: Record<ApplicationStatus, number> = {
    pending: 25,
    shortlisted: 50,
    interview: 75,
    accepted: 100,
    rejected: 100,
};

export default function ApplicationProgress({ application, compact = false }: ApplicationProgressProps) {
    const status = application.status;
    const currentIdx = stageIndex[status];
    const isRejected = status === 'rejected';
    const isAccepted = status === 'accepted';
    const percent = stagePercent[status];

    const steps = [
        { key: 'pending', label: 'Lamaran Terkirim', short: 'Terkirim' },
        { key: 'shortlisted', label: 'Seleksi Awal', short: 'Shortlist' },
        { key: 'interview', label: 'Interview', short: 'Interview' },
        {
            key: 'result',
            label: isAccepted ? 'Diterima' : isRejected ? 'Belum Lolos' : 'Keputusan',
            short: isAccepted ? 'Diterima' : isRejected ? 'Ditolak' : 'Hasil',
        },
    ];

    const progressTone: 'primary' | 'highlight' | 'ink' = isRejected
        ? 'ink'
        : status === 'interview'
          ? 'highlight'
          : 'primary';

    return (
        <div className="space-y-4">
            <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-muted-foreground">
                        Progress Lamaran
                    </span>
                    <span
                        className={cn(
                            'font-semibold tabular-nums',
                            isRejected
                                ? 'text-destructive'
                                : isAccepted
                                  ? 'text-primary'
                                  : status === 'interview'
                                    ? 'text-highlight'
                                    : 'text-foreground',
                        )}
                    >
                        {isRejected
                            ? 'Proses Selesai · Belum Lolos'
                            : isAccepted
                              ? '100% · Selamat, Diterima!'
                              : `Tahap ${currentIdx + 1} dari 4 (${percent}%)`}
                    </span>
                </div>

                <Progress
                    value={percent}
                    tone={progressTone}
                    aria-label="Progress lamaran"
                    className={isRejected ? '[&>[data-slot=progress-indicator]]:bg-destructive' : undefined}
                />

                <ol aria-label="Tahapan lamaran" className="grid grid-cols-4 gap-2 pt-1">
                    {steps.map((step, idx) => {
                        const done = idx < currentIdx || (idx === 3 && isAccepted);
                        const active = idx === currentIdx;
                        const failed = idx === 3 && isRejected;

                        let dotClass = 'border-border bg-card text-muted-foreground';
                        let labelClass = 'text-muted-foreground';

                        if (failed) {
                            dotClass = 'border-destructive bg-destructive text-destructive-foreground';
                            labelClass = 'font-semibold text-destructive';
                        } else if (done) {
                            dotClass = 'border-primary bg-primary text-primary-foreground';
                            labelClass = 'font-medium text-foreground';
                        } else if (active) {
                            dotClass =
                                status === 'interview'
                                    ? 'border-highlight bg-highlight text-highlight-foreground ring-4 ring-highlight/20'
                                    : 'border-primary bg-primary text-primary-foreground ring-4 ring-primary/20';
                            labelClass =
                                status === 'interview' ? 'font-semibold text-highlight' : 'font-semibold text-primary';
                        }

                        return (
                            <li
                                key={step.key}
                                aria-current={active ? 'step' : undefined}
                                className="flex flex-col items-center text-center"
                            >
                                <span
                                    className={cn(
                                        'inline-flex size-7 items-center justify-center rounded-full border font-mono text-xs font-bold transition-colors',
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

            {status === 'interview' && (
                <Alert variant="highlight">
                    <CalendarClock />
                    <AlertTitle>Undangan Interview</AlertTitle>
                    <AlertDescription className="w-full space-y-2">
                        <dl className="space-y-1 text-sm">
                            <div>
                                <dt className="inline font-semibold text-foreground">Jadwal: </dt>
                                <dd className="inline text-muted-foreground">
                                    {application.interview_schedule ?? 'Menunggu konfirmasi jadwal dari pemberi gig'}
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
                                <span className="font-semibold">Catatan Pemberi Gig: </span>
                                {application.employer_note}
                            </p>
                        )}
                    </AlertDescription>
                </Alert>
            )}

            {isAccepted && (
                <Alert variant="soft">
                    <CheckCircle2 />
                    <AlertTitle>Selamat! Lamaranmu diterima oleh Pemberi Gig.</AlertTitle>
                    <AlertDescription>
                        {application.employer_note
                            ? application.employer_note
                            : 'Pemberi gig akan segera menghubungimu untuk briefing dan mulai kerja.'}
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
                    <AlertTitle>Catatan Pemberi Gig</AlertTitle>
                    <AlertDescription>{application.employer_note}</AlertDescription>
                </Alert>
            )}
        </div>
    );
}
