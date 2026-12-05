export type UserMode = 'seeker' | 'employer';
export type WorkType = 'onsite' | 'remote' | 'hybrid';
export type PayType = 'hourly' | 'daily' | 'fixed';
export type GigStatus = 'draft' | 'open' | 'closed';
export type ApplicationStatus = 'pending' | 'shortlisted' | 'accepted' | 'rejected';

export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    active_mode: UserMode;
    phone: string | null;
    location: string | null;
    bio: string | null;
    skills: string | null;
    created_at: string;
    updated_at: string;
}

export interface Category {
    id: number;
    name: string;
    slug: string;
    kind: string;
}

export interface GigApplication {
    id: number;
    gig_id: number;
    seeker_id: number;
    cover_note: string;
    proposed_pay: number | null;
    status: ApplicationStatus;
    created_at: string;
    updated_at: string;
    gig?: Gig;
    seeker?: User;
}

export interface Gig {
    id: number;
    employer_id: number;
    category_id: number;
    title: string;
    slug: string;
    description: string;
    work_type: WorkType;
    location: string | null;
    schedule_note: string | null;
    pay_type: PayType;
    budget_min: number;
    budget_max: number | null;
    slots: number;
    status: GigStatus;
    published_at: string | null;
    created_at: string;
    updated_at: string;
    employer?: User;
    category?: Category;
    applications?: GigApplication[];
    applications_count?: number;
}

export interface SharedProps {
    [key: string]: unknown;
    name: string;
    status?: string | null;
    auth?: {
        user: User | null;
    };
}

const idrFormatter = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
});

export function formatIDR(amount: number): string {
    return idrFormatter.format(amount);
}

export function formatBudget(min: number, max: number | null, payType: PayType): string {
    const unit = payTypeLabels[payType] ?? '';
    if (max && max > min) {
        return `${formatIDR(min)} – ${formatIDR(max)} ${unit}`;
    }

    return `${formatIDR(min)} ${unit}`;
}

export const workTypeLabels: Record<WorkType, string> = {
    onsite: 'Di Lokasi (Onsite)',
    remote: 'Remote / Online',
    hybrid: 'Hybrid',
};

export const payTypeLabels: Record<PayType, string> = {
    hourly: '/ jam',
    daily: '/ hari',
    fixed: '/ proyek',
};

export const gigStatusMeta: Record<GigStatus, { label: string; className: string }> = {
    open: { label: 'Dibuka', className: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
    draft: { label: 'Draft', className: 'bg-stone-100 text-stone-700 border-stone-200' },
    closed: { label: 'Ditutup', className: 'bg-rose-100 text-rose-800 border-rose-200' },
};

export const applicationStatusMeta: Record<ApplicationStatus, { label: string; className: string }> = {
    pending: { label: 'Menunggu Review', className: 'bg-amber-100 text-amber-800 border-amber-200' },
    shortlisted: { label: 'Shortlisted', className: 'bg-sky-100 text-sky-800 border-sky-200' },
    accepted: { label: 'Diterima', className: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
    rejected: { label: 'Ditolak', className: 'bg-rose-100 text-rose-800 border-rose-200' },
};

