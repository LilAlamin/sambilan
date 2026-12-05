import type { ApplicationStatus, GigApplication } from '../types';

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

    const barColor = isRejected
        ? 'bg-rose-500'
        : isAccepted
          ? 'bg-emerald-500'
          : status === 'interview'
            ? 'bg-violet-600'
            : 'bg-emerald-500';

    return (
        <div className="space-y-4">
            <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-stone-700">Progress Lamaran</span>
                    <span
                        className={`font-semibold ${
                            isRejected
                                ? 'text-rose-700'
                                : isAccepted
                                  ? 'text-emerald-700'
                                  : status === 'interview'
                                    ? 'text-violet-700'
                                    : 'text-stone-600'
                        }`}
                    >
                        {isRejected
                            ? 'Proses Selesai • Belum Lolos'
                            : isAccepted
                              ? '100% • Selamat, Diterima!'
                              : `Tahap ${currentIdx + 1} dari 4 (${percent}%)`}
                    </span>
                </div>

                <div
                    role="progressbar"
                    aria-label="Progress lamaran"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={percent}
                    className="h-2 w-full overflow-hidden rounded-full bg-stone-200"
                >
                    <div
                        className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                        style={{ width: `${percent}%` }}
                    />
                </div>

                <ol aria-label="Tahapan lamaran" className="grid grid-cols-4 gap-2 pt-1">
                    {steps.map((step, idx) => {
                        const done = idx < currentIdx || (idx === 3 && isAccepted);
                        const active = idx === currentIdx;
                        const failed = idx === 3 && isRejected;

                        let dotClass = 'border-stone-300 bg-white text-stone-400';
                        let labelClass = 'text-stone-400';

                        if (failed) {
                            dotClass = 'border-rose-500 bg-rose-500 text-white';
                            labelClass = 'font-semibold text-rose-700';
                        } else if (done) {
                            dotClass = 'border-emerald-600 bg-emerald-600 text-white';
                            labelClass = 'font-medium text-emerald-800';
                        } else if (active) {
                            dotClass =
                                status === 'interview'
                                    ? 'border-violet-600 bg-violet-600 text-white ring-4 ring-violet-100'
                                    : 'border-emerald-600 bg-emerald-600 text-white ring-4 ring-emerald-100';
                            labelClass =
                                status === 'interview'
                                    ? 'font-semibold text-violet-800'
                                    : 'font-semibold text-emerald-800';
                        }

                        return (
                            <li
                                key={step.key}
                                aria-current={active ? 'step' : undefined}
                                className="flex flex-col items-center text-center"
                            >
                                <span
                                    className={`inline-flex size-7 items-center justify-center rounded-full border text-xs font-bold transition ${dotClass}`}
                                >
                                    {failed ? '✕' : done ? '✓' : idx + 1}
                                </span>
                                <span className={`mt-1.5 text-[11px] leading-tight sm:text-xs ${labelClass}`}>
                                    {compact ? step.short : step.label}
                                </span>
                            </li>
                        );
                    })}
                </ol>
            </div>

            {status === 'interview' && (
                <div className="rounded-xl border border-violet-200 bg-violet-50/90 p-4 text-sm text-violet-950">
                    <p className="text-xs font-semibold uppercase tracking-wide text-violet-700">Undangan Interview</p>
                    <dl className="mt-2 space-y-1.5 text-sm">
                        <div>
                            <dt className="inline font-medium text-violet-900">Jadwal: </dt>
                            <dd className="inline text-violet-800">
                                {application.interview_schedule ?? 'Menunggu konfirmasi jadwal dari pemberi gig'}
                            </dd>
                        </div>
                        {application.interview_location && (
                            <div>
                                <dt className="inline font-medium text-violet-900">Lokasi / Link: </dt>
                                <dd className="inline break-words text-violet-800">{application.interview_location}</dd>
                            </div>
                        )}
                    </dl>
                    {application.employer_note && (
                        <p className="mt-2.5 rounded-lg bg-white/80 p-2.5 text-xs leading-relaxed text-violet-900">
                            <span className="font-semibold">Catatan Pemberi Gig: </span>
                            {application.employer_note}
                        </p>
                    )}
                </div>
            )}

            {isAccepted && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950">
                    <p className="font-semibold text-emerald-900">Selamat! Lamaranmu diterima oleh Pemberi Gig.</p>
                    {application.employer_note ? (
                        <p className="mt-1.5 text-xs leading-relaxed text-emerald-800">{application.employer_note}</p>
                    ) : (
                        <p className="mt-1 text-xs text-emerald-800">
                            Pemberi gig akan segera menghubungimu untuk briefing dan mulai kerja.
                        </p>
                    )}
                </div>
            )}

            {isRejected && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-950">
                    <p className="font-semibold text-rose-900">Lamaran belum lolos untuk posisi ini.</p>
                    {application.employer_note && (
                        <p className="mt-1.5 text-xs leading-relaxed text-rose-800">
                            Catatan: {application.employer_note}
                        </p>
                    )}
                </div>
            )}

            {!isAccepted && !isRejected && status !== 'interview' && application.employer_note && (
                <div className="rounded-xl border border-sky-200 bg-sky-50 p-3.5 text-xs text-sky-900">
                    <span className="font-semibold">Catatan Pemberi Gig: </span>
                    {application.employer_note}
                </div>
            )}
        </div>
    );
}
