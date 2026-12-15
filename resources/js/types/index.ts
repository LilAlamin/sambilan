export type UserMode = 'seeker' | 'employer';
export type UserRole = 'user' | 'super_admin';
export type WorkType = 'onsite' | 'remote' | 'hybrid';
export type PayType = 'hourly' | 'daily' | 'fixed';
export type GigStatus = 'draft' | 'open' | 'closed' | 'taken_down';
export type ApplicationStatus = 'pending' | 'shortlisted' | 'interview' | 'accepted' | 'rejected';

export interface EmployerProfile {
    id: number;
    user_id: number;
    business_name: string;
    business_type: string | null;
    phone: string | null;
    location: string | null;
    website: string | null;
    description: string | null;
    created_at: string;
    updated_at: string;
}

export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    role?: UserRole;
    active_mode: UserMode;
    suspended_at?: string | null;
    suspended_reason?: string | null;
    phone: string | null;
    location: string | null;
    bio: string | null;
    skills: string | null;
    created_at: string;
    updated_at: string;
    employer_profile?: EmployerProfile | null;
    posted_gigs_count?: number;
    applications_count?: number;
}

export interface Category {
    id: number;
    name: string;
    slug: string;
    kind: string;
    gigs_count?: number;
}

export interface GigApplication {
    id: number;
    gig_id: number;
    seeker_id: number;
    cover_note: string;
    proposed_pay: number | null;
    status: ApplicationStatus;
    interview_schedule: string | null;
    interview_location: string | null;
    employer_note: string | null;
    status_updated_at: string | null;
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
    moderated_at?: string | null;
    moderation_note?: string | null;
    created_at: string;
    updated_at: string;
    employer?: User;
    category?: Category;
    applications?: GigApplication[];
    applications_count?: number;
}

export interface ConversationParticipant {
    id: number;
    conversation_id: number;
    user_id: number;
    last_read_at: string | null;
    user?: User;
}

export interface ChatMessage {
    id: number;
    conversation_id: number;
    sender_id: number;
    body: string;
    created_at: string;
    sender?: User;
}

export interface Conversation {
    id: number;
    gig_application_id: number;
    last_message_at: string | null;
    created_at: string;
    gig_application?: GigApplication;
    participants?: ConversationParticipant[];
    messages?: ChatMessage[];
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

export type DensBadgeVariant =
    | 'default'
    | 'highlight'
    | 'soft'
    | 'secondary'
    | 'outline'
    | 'success'
    | 'warning'
    | 'info'
    | 'destructive';

export const gigStatusMeta: Record<GigStatus, { label: string; className: string; badgeVariant: DensBadgeVariant }> = {
    open: {
        label: 'Dibuka',
        className: 'bg-success text-success-foreground border-transparent',
        badgeVariant: 'success',
    },
    draft: {
        label: 'Draft',
        className: 'bg-secondary text-secondary-foreground border-transparent',
        badgeVariant: 'secondary',
    },
    closed: {
        label: 'Ditutup',
        className: 'bg-destructive/15 text-destructive border-destructive/25',
        badgeVariant: 'destructive',
    },
    taken_down: {
        label: 'Ditakedown Admin',
        className: 'bg-destructive/15 text-destructive border-destructive/25',
        badgeVariant: 'destructive',
    },
};

export const applicationStatusMeta: Record<
    ApplicationStatus,
    { label: string; className: string; badgeVariant: DensBadgeVariant }
> = {
    pending: {
        label: 'Menunggu Review',
        className: 'bg-warning text-warning-foreground border-transparent',
        badgeVariant: 'warning',
    },
    shortlisted: {
        label: 'Shortlisted',
        className: 'bg-soft text-soft-foreground border-transparent',
        badgeVariant: 'soft',
    },
    interview: {
        label: 'Tahap Interview',
        className: 'bg-highlight text-highlight-foreground border-transparent',
        badgeVariant: 'highlight',
    },
    accepted: {
        label: 'Diterima',
        className: 'bg-success text-success-foreground border-transparent',
        badgeVariant: 'success',
    },
    rejected: {
        label: 'Belum Lolos',
        className: 'bg-destructive/15 text-destructive border-destructive/25',
        badgeVariant: 'destructive',
    },
};

export function getEmployerDisplayName(employer?: User | null): string {
    const businessName = employer?.employer_profile?.business_name?.trim();
    if (businessName) {
        return businessName;
    }
    return employer?.name ?? 'Pemberi Sambilan';
}
