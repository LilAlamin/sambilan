import { Link, usePage } from '@inertiajs/react';
import { ArrowRight, MessageSquare } from 'lucide-react';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import AppLayout from '@/layouts/AppLayout';
import { cn } from '@/lib/utils';
import { applicationStatusMeta, type Conversation, type SharedProps } from '@/types';

interface Props {
    conversations: Conversation[];
}

function getInitials(name: string): string {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
}

export default function Index({ conversations }: Props) {
    const user = usePage<SharedProps>().props.auth?.user ?? null;
    const isEmployer = user?.active_mode === 'employer';

    return (
        <AppLayout title="Chat">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                    <h1 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
                        Pesan &amp; Chat
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        {isEmployer
                            ? 'Percakapan dengan pelamar pada sambilan yang kamu pasang secara real-time.'
                            : 'Percakapan dengan pemberi sambilan dari lamaran yang kamu kirim secara real-time.'}
                    </p>
                </div>
                {conversations.length > 0 && (
                    <Badge variant="soft" className="font-mono">
                        {conversations.length} percakapan
                    </Badge>
                )}
            </div>

            {conversations.length > 0 ? (
                <div className="mt-6 space-y-3">
                    {conversations.map((conv) => {
                        const otherParticipant = conv.participants?.find((p) => p.user_id !== user?.id);
                        const myParticipant = conv.participants?.find((p) => p.user_id === user?.id);
                        const lastMessage = conv.messages?.[0] ?? null;
                        const app = conv.gig_application;
                        const badge = app ? applicationStatusMeta[app.status] : null;
                        const otherName = otherParticipant?.user?.name ?? 'Pengguna Sambilan';

                        const hasUnread = Boolean(
                            conv.last_message_at &&
                            lastMessage &&
                            lastMessage.sender_id !== user?.id &&
                            (!myParticipant?.last_read_at ||
                                new Date(conv.last_message_at) > new Date(myParticipant.last_read_at)),
                        );

                        return (
                            <Link
                                key={conv.id}
                                href={`/chat/${conv.id}`}
                                className="block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                                <Card
                                    className={cn(
                                        'transition-shadow hover:shadow-raised',
                                        hasUnread && 'shadow-raised ring-highlight/40',
                                    )}
                                >
                                    <CardContent className="flex items-start justify-between gap-4">
                                        <div className="flex min-w-0 items-start gap-3.5">
                                            <Avatar className="mt-0.5 size-10">
                                                <AvatarFallback>{getInitials(otherName)}</AvatarFallback>
                                            </Avatar>
                                            <div className="min-w-0 space-y-1">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <h2 className="text-base font-semibold text-foreground">
                                                        {otherName}
                                                    </h2>
                                                    {badge && <Badge variant={badge.badgeVariant}>{badge.label}</Badge>}
                                                    {hasUnread && <Badge variant="highlight">Pesan Baru</Badge>}
                                                </div>

                                                {app?.gig && (
                                                    <p className="text-xs font-semibold text-primary">
                                                        Lowongan: {app.gig.title}
                                                    </p>
                                                )}

                                                <p className="truncate text-sm text-muted-foreground">
                                                    {lastMessage
                                                        ? `${lastMessage.sender_id === user?.id ? 'Kamu: ' : ''}${lastMessage.body}`
                                                        : 'Belum ada pesan. Mulai percakapan sekarang.'}
                                                </p>
                                            </div>
                                        </div>

                                        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-primary">
                                            <span>Buka</span>
                                            <ArrowRight className="size-3.5" />
                                        </span>
                                    </CardContent>
                                </Card>
                            </Link>
                        );
                    })}
                </div>
            ) : (
                <Card variant="inset" className="mt-8 items-center py-12 text-center">
                    <CardContent className="flex flex-col items-center gap-2">
                        <MessageSquare className="size-6 text-primary" />
                        <p className="text-base font-semibold text-foreground">Belum ada percakapan.</p>
                        <p className="text-sm text-muted-foreground">
                            {isEmployer
                                ? 'Mulai chat dari halaman Daftar Pelamar pada lowongan sambilan yang kamu buka.'
                                : 'Mulai chat dari halaman Progress Lamaran untuk menghubungi pemberi sambilan.'}
                        </p>
                    </CardContent>
                </Card>
            )}
        </AppLayout>
    );
}
