import { Form, Link, usePage } from '@inertiajs/react';
import { useConnectionStatus, useEcho } from '@laravel/echo-react';
import { ArrowLeft, CalendarClock, Send } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge, StatusDot } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/AppLayout';
import { reverbConfigured } from '@/app';
import { cn } from '@/lib/utils';
import { applicationStatusMeta, type ChatMessage, type Conversation, type SharedProps } from '@/types';

interface Props {
    conversation: Conversation;
    messages: ChatMessage[];
}

interface MessageSentPayload {
    id: number;
    conversation_id: number;
    sender_id: number;
    sender_name: string;
    body: string;
    created_at: string;
}

interface TypingWhisperPayload {
    user_id: number;
    name: string;
    typing: boolean;
}

function getInitials(name: string): string {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
}

export default function Show({ conversation, messages: initialMessages }: Props) {
    const user = usePage<SharedProps>().props.auth?.user ?? null;
    const rawConnectionStatus = useConnectionStatus();
    const connectionStatus = reverbConfigured ? rawConnectionStatus : 'disconnected';
    const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
    const [typingUser, setTypingUser] = useState<string | null>(null);

    const endRef = useRef<HTMLDivElement>(null);
    const lastWhisperSentAt = useRef<number>(0);
    const stopOwnTypingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const clearPeerTypingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        setMessages(initialMessages);
    }, [initialMessages]);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages.length, typingUser]);

    const { channel } = useEcho<MessageSentPayload>(`conversations.${conversation.id}`, 'MessageSent', (event) => {
        if (event.sender_id !== user?.id) {
            setTypingUser(null);
        }

        setMessages((prev) => {
            if (prev.some((m) => m.id === event.id)) {
                return prev;
            }

            return [
                ...prev,
                {
                    id: event.id,
                    conversation_id: event.conversation_id,
                    sender_id: event.sender_id,
                    body: event.body,
                    created_at: event.created_at,
                    sender: {
                        id: event.sender_id,
                        name: event.sender_name,
                        email: '',
                        email_verified_at: null,
                        active_mode: 'seeker',
                        phone: null,
                        location: null,
                        bio: null,
                        skills: null,
                        created_at: event.created_at,
                        updated_at: event.created_at,
                    },
                },
            ];
        });
    });

    useEffect(() => {
        const activeChannel = channel();
        if (!activeChannel) {
            return;
        }

        const handleWhisper = (payload: TypingWhisperPayload) => {
            if (!payload || payload.user_id === user?.id) {
                return;
            }

            if (clearPeerTypingTimer.current) {
                clearTimeout(clearPeerTypingTimer.current);
                clearPeerTypingTimer.current = null;
            }

            if (!payload.typing) {
                setTypingUser(null);
                return;
            }

            setTypingUser(payload.name);
            clearPeerTypingTimer.current = setTimeout(() => {
                setTypingUser(null);
            }, 3000);
        };

        activeChannel.listenForWhisper('typing', handleWhisper);

        return () => {
            activeChannel.stopListeningForWhisper('typing', handleWhisper);
            if (clearPeerTypingTimer.current) {
                clearTimeout(clearPeerTypingTimer.current);
            }
            if (stopOwnTypingTimer.current) {
                clearTimeout(stopOwnTypingTimer.current);
            }
        };
    }, [channel, user?.id]);

    const emitTyping = useCallback(
        (isTyping: boolean) => {
            if (!user) {
                return;
            }

            channel()?.whisper('typing', {
                user_id: user.id,
                name: user.name,
                typing: isTyping,
            });
        },
        [channel, user],
    );

    const handleInputChange = (value: string) => {
        if (stopOwnTypingTimer.current) {
            clearTimeout(stopOwnTypingTimer.current);
            stopOwnTypingTimer.current = null;
        }

        if (value.trim() === '') {
            emitTyping(false);
            return;
        }

        const now = Date.now();
        if (now - lastWhisperSentAt.current > 500) {
            emitTyping(true);
            lastWhisperSentAt.current = now;
        }

        stopOwnTypingTimer.current = setTimeout(() => {
            emitTyping(false);
        }, 2000);
    };

    const handleStopTyping = () => {
        if (stopOwnTypingTimer.current) {
            clearTimeout(stopOwnTypingTimer.current);
            stopOwnTypingTimer.current = null;
        }
        lastWhisperSentAt.current = 0;
        emitTyping(false);
    };

    const otherParticipant = conversation.participants?.find((p) => p.user_id !== user?.id);
    const otherName = otherParticipant?.user?.name ?? 'Pengguna Sambilan';
    const app = conversation.gig_application;
    const gig = app?.gig;
    const statusBadge = app ? applicationStatusMeta[app.status] : null;

    const statusIndicator =
        connectionStatus === 'connected'
            ? { label: 'Real-time Aktif', variant: 'soft' as const, dotTone: 'brand' as const, pulse: false }
            : connectionStatus === 'connecting' || connectionStatus === 'reconnecting'
              ? { label: 'Menghubungkan...', variant: 'warning' as const, dotTone: 'highlight' as const, pulse: true }
              : { label: 'Reverb Offline', variant: 'secondary' as const, dotTone: 'muted' as const, pulse: false };

    return (
        <AppLayout title={`Chat — ${otherName}`}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <Button asChild variant="ghost" size="sm" className="-ml-2">
                    <Link href="/chat">
                        <ArrowLeft className="size-4" />
                        <span>Kembali ke daftar chat</span>
                    </Link>
                </Button>
                <Badge variant={statusIndicator.variant}>
                    <StatusDot
                        tone={statusIndicator.dotTone}
                        className={statusIndicator.pulse ? 'animate-pulse' : undefined}
                    />
                    {statusIndicator.label}
                </Badge>
            </div>

            <Card className="gap-0 overflow-hidden rounded-3xl py-0">
                <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-5 py-4">
                    <div className="flex min-w-0 items-center gap-3">
                        <Avatar className="size-10">
                            <AvatarFallback>{getInitials(otherName)}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                                <h1 className="truncate text-base font-bold tracking-[-0.015em] text-foreground sm:text-lg">
                                    {otherName}
                                </h1>
                                {statusBadge && <Badge variant={statusBadge.badgeVariant}>{statusBadge.label}</Badge>}
                            </div>
                            {gig && (
                                <p className="mt-0.5 truncate text-xs text-muted-foreground">
                                    Lowongan:{' '}
                                    <Link
                                        href={
                                            user?.id === gig.employer_id
                                                ? `/employer/gigs/${gig.id}`
                                                : `/gigs/${gig.id}`
                                        }
                                        className="font-semibold text-primary hover:underline"
                                    >
                                        {gig.title}
                                    </Link>
                                </p>
                            )}
                        </div>
                    </div>

                    {app?.interview_schedule && (
                        <Badge variant="highlight" className="max-w-full gap-1.5 py-1">
                            <CalendarClock className="size-3.5 shrink-0" />
                            <span className="truncate">Interview: {app.interview_schedule}</span>
                        </Badge>
                    )}
                </header>

                <div
                    role="log"
                    aria-live="polite"
                    aria-label="Riwayat pesan"
                    className="flex h-[26rem] flex-col gap-3 overflow-y-auto bg-surface p-5"
                >
                    {messages.length > 0 ? (
                        messages.map((msg) => {
                            const isMine = msg.sender_id === user?.id;
                            const timeLabel = new Date(msg.created_at).toLocaleTimeString('id-ID', {
                                hour: '2-digit',
                                minute: '2-digit',
                            });

                            return (
                                <div key={msg.id} className={cn('flex flex-col', isMine ? 'items-end' : 'items-start')}>
                                    <span className="mb-1 px-1 text-[11px] font-medium text-muted-foreground">
                                        {isMine ? 'Kamu' : (msg.sender?.name ?? 'Lawan Bicara')} &middot;{' '}
                                        <span className="font-mono tabular-nums">{timeLabel}</span>
                                    </span>
                                    <div
                                        className={cn(
                                            'max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line sm:max-w-[70%]',
                                            isMine
                                                ? 'rounded-br-sm bg-primary text-primary-foreground shadow-xs'
                                                : 'rounded-bl-sm bg-card text-foreground shadow-xs ring-1 ring-border/70',
                                        )}
                                    >
                                        {msg.body}
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="my-auto text-center text-sm text-muted-foreground">
                            Belum ada pesan. Kirim sapaan pertama untuk mulai berdiskusi!
                        </div>
                    )}

                    {typingUser && (
                        <div className="flex flex-col items-start" role="status" aria-live="polite">
                            <span className="mb-1 px-1 text-[11px] font-medium text-muted-foreground">
                                {typingUser} sedang mengetik...
                            </span>
                            <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-card px-4 py-3 shadow-xs ring-1 ring-border/70">
                                <span
                                    className="typing-dot size-2 rounded-full bg-primary"
                                    style={{ animationDelay: '0ms' }}
                                />
                                <span
                                    className="typing-dot size-2 rounded-full bg-primary"
                                    style={{ animationDelay: '150ms' }}
                                />
                                <span
                                    className="typing-dot size-2 rounded-full bg-primary"
                                    style={{ animationDelay: '300ms' }}
                                />
                            </div>
                        </div>
                    )}

                    <div ref={endRef} />
                </div>

                <div className="border-t border-border bg-card p-4">
                    <Form
                        action={`/chat/${conversation.id}/messages`}
                        method="post"
                        resetOnSuccess={['body']}
                        onStart={handleStopTyping}
                        options={{ preserveScroll: true }}
                        className="flex flex-col gap-2.5 sm:flex-row sm:items-start"
                    >
                        {({ errors, processing }) => (
                            <>
                                <div className="flex-1 space-y-1">
                                    <label htmlFor="chat-body" className="sr-only">
                                        Tulis pesan
                                    </label>
                                    <Input
                                        id="chat-body"
                                        name="body"
                                        type="text"
                                        required
                                        maxLength={2000}
                                        autoComplete="off"
                                        enterKeyHint="send"
                                        onChange={(e) => handleInputChange(e.target.value)}
                                        onBlur={handleStopTyping}
                                        placeholder="Tulis pesan untuk pemberi/pencari sambilan..."
                                        aria-invalid={Boolean(errors.body)}
                                        className="h-11 rounded-full px-4"
                                    />
                                    {errors.body && (
                                        <p className="px-2 text-xs font-medium text-destructive">{errors.body}</p>
                                    )}
                                </div>

                                <Button type="submit" size="lg" disabled={processing} className="h-11 shrink-0">
                                    <Send className="size-4" />
                                    <span>{processing ? 'Mengirim...' : 'Kirim Pesan'}</span>
                                </Button>
                            </>
                        )}
                    </Form>
                </div>
            </Card>
        </AppLayout>
    );
}
