import { Link } from '@inertiajs/react';

import { type ApplicationStatus, applicationStatusMeta, formatBudget, type Gig, workTypeLabels } from '../types';

interface GigCardProps {
    gig: Gig;
    href?: string;
    applicationStatus?: ApplicationStatus;
}

export default function GigCard({ gig, href, applicationStatus }: GigCardProps) {
    const target = href ?? `/gigs/${gig.id}`;
    const workBadge =
        gig.work_type === 'remote'
            ? 'bg-sky-50 text-sky-800 border-sky-200'
            : gig.work_type === 'hybrid'
              ? 'bg-amber-50 text-amber-800 border-amber-200'
              : 'bg-emerald-50 text-emerald-800 border-emerald-200';
    const appBadge = applicationStatus ? applicationStatusMeta[applicationStatus] : null;

    return (
        <article className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-xs transition hover:border-emerald-300 hover:shadow-sm">
            <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700">
                        {gig.category?.name ?? 'Umum'}
                    </span>
                    <span className={`rounded-full border px-2.5 py-1 text-xs font-medium ${workBadge}`}>
                        {workTypeLabels[gig.work_type]}
                    </span>
                </div>

                {appBadge && (
                    <div className="mt-2.5">
                        <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${appBadge.className}`}
                        >
                            <span>Sudah Dilamar • {appBadge.label}</span>
                        </span>
                    </div>
                )}

                <h3 className="mt-3 text-lg font-semibold leading-snug text-stone-900">
                    <Link href={target} className="hover:text-emerald-700">
                        {gig.title}
                    </Link>
                </h3>

                <p className="mt-1.5 text-sm font-semibold text-emerald-700">
                    {formatBudget(gig.budget_min, gig.budget_max, gig.pay_type)}
                </p>

                <p className="mt-2 line-clamp-2 text-sm text-stone-600">{gig.description}</p>
            </div>

            <div className="mt-4 border-t border-stone-100 pt-3 text-xs text-stone-600">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <span>{gig.location ?? 'Bisa dikerjakan dari mana saja'}</span>
                    <span>Kuota {gig.slots} orang</span>
                </div>
                {gig.schedule_note && <p className="mt-1 text-stone-500">Jadwal: {gig.schedule_note}</p>}
                <div className="mt-2 flex items-center justify-between text-stone-500">
                    <span>Oleh {gig.employer?.name ?? 'Pemberi Gig'}</span>
                    {typeof gig.applications_count === 'number' && <span>{gig.applications_count} pelamar</span>}
                </div>

                <Link
                    href={target}
                    className={`mt-3.5 inline-flex min-h-10 w-full items-center justify-center rounded-xl px-4 text-xs font-semibold transition ${
                        appBadge
                            ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                            : 'bg-stone-900 text-white hover:bg-emerald-700'
                    }`}
                >
                    {appBadge ? 'Cek Progress Lamaran →' : 'Lihat Detail & Lamar →'}
                </Link>
            </div>
        </article>
    );
}
