import { Form, Link, usePage } from '@inertiajs/react';
import { useConnectionStatus, useEcho } from '@laravel/echo-react';
import { useCallback, useEffect, useRef, useState } from 'react';

import AppLayout from '@/layouts/AppLayout';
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

export default function Show({ conversation, messages: initialMessages }: Props) {
    const user = usePage<SharedProps>().props.auth?.user ?? null;
    const connectionStatus = useConnectionStatus();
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
    const app = conversation.gig_application;
    const gig = app?.gig;
    const statusBadge = app ? applicationStatusMeta[app.status] : null;

    const statusIndicator =
        connectionStatus === 'connected'
            ? {
                  label: 'Real-time Aktif',
                  dot: 'bg-emerald-500',
                  pill: 'border-emerald-200 bg-emerald-50 text-emerald-800',
              }
            : connectionStatus === 'connecting' || connectionStatus === 'reconnecting'
              ? {
                    label: 'Menghubungkan...',
                    dot: 'bg-amber-500 animate-pulse',
                    pill: 'border-amber-200 bg-amber-50 text-amber-800',
                }
              : { label: 'Reverb Offline', dot: 'bg-stone-400', pill: 'border-stone-200 bg-stone-100 text-stone-600' };

    return (
        <AppLayout title={`Chat — ${otherParticipant?.user?.name ?? 'Percakapan'}`}>
            <div className="mb-4 flex items-center justify-between gap-2">
                <Link href="/chat" className="text-sm font-medium text-emerald-700 hover:underline">
                    ← Kembali ke daftar chat
                </Link>
                <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${statusIndicator.pill}`}
                >
                    <span className={`size-2 rounded-full ${statusIndicator.dot}`} />
                    {statusIndicator.label}
                </span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs">
                <header className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 bg-stone-50/80 px-5 py-4">
                    <div>
                        <div className="flex flex-wrap items-center gap-2">
                            <h1 className="text-lg font-semibold text-stone-900">
                                {otherParticipant?.user?.name ?? 'Pengguna Sambilan'}
                            </h1>
                            {statusBadge && (
                                <span
                                    className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusBadge.className}`}
                                >
                                    {statusBadge.label}
                                </span>
                            )}
                        </div>
                        {gig && (
                            <p className="mt-0.5 text-xs text-stone-600">
                                Lowongan:{' '}
                                <Link
                                    href={user?.id === gig.employer_id ? `/employer/gigs/${gig.id}` : `/gigs/${gig.id}`}
                                    className="font-medium text-emerald-700 hover:underline"
                                >
                                    {gig.title}
                                </Link>
                            </p>
                        )}
                    </div>

                    {app?.interview_schedule && (
                        <div className="rounded-xl border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs text-violet-900">
                            <span className="font-semibold">Interview:</span> {app.interview_schedule}
                        </div>
                    )}
                </header>

                <div
                    role="log"
                    aria-live="polite"
                    aria-label="Riwayat pesan"
                    className="flex h-[26rem] flex-col gap-3 overflow-y-auto bg-stone-50/40 p-5"
                >
                    {messages.length > 0 ? (
                        messages.map((msg) => {
                            const isMine = msg.sender_id === user?.id;
                            const timeLabel = new Date(msg.created_at).toLocaleTimeString('id-ID', {
                                hour: '2-digit',
                                minute: '2-digit',
                            });

                            return (
                                <div key={msg.id} className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}>
                                    <span className="mb-1 px-1 text-[11px] font-medium text-stone-500">
                                        {isMine ? 'Kamu' : (msg.sender?.name ?? 'Lawan Bicara')} • {timeLabel}
                                    </span>
                                    <div
                                        className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line sm:max-w-[70%] ${
                                            isMine
                                                ? 'rounded-br-sm bg-emerald-600 text-white'
                                                : 'rounded-bl-sm border border-stone-200 bg-white text-stone-900'
                                        }`}
                                    >
                                        {msg.body}
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="my-auto text-center text-sm text-stone-500">
                            Belum ada pesan. Kirim sapaan pertama untuk mulai berdiskusi!
                        </div>
                    )}

                    {typingUser && (
                        <div className="flex flex-col items-start" role="status" aria-live="polite">
                            <span className="mb-1 px-1 text-[11px] font-medium text-stone-500">
                                {typingUser} sedang mengetik...
                            </span>
                            <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-stone-200 bg-white px-4 py-3 shadow-xs">
                                <span
                                    className="typing-dot size-2 rounded-full bg-emerald-600"
                                    style={{ animationDelay: '0ms' }}
                                />
                                <span
                                    className="typing-dot size-2 rounded-full bg-emerald-600"
                                    style={{ animationDelay: '150ms' }}
                                />
                                <span
                                    className="typing-dot size-2 rounded-full bg-emerald-600"
                                    style={{ animationDelay: '300ms' }}
                                />
                            </div>
                        </div>
                    )}

                    <div ref={endRef} />
                </div>

                <div className="border-t border-stone-200 bg-white p-4">
                    <Form
                        action={`/chat/${conversation.id}/messages`}
                        method="post"
                        resetOnSuccess={['body']}
                        onStart={handleStopTyping}
                        options={{ preserveScroll: true }}
                        className="flex flex-col gap-2.5 sm:flex-row sm:items-end"
                    >
                        {({ errors, processing }) => (
                            <>
                                <div className="flex-1 space-y-1">
                                    <label htmlFor="chat-body" className="sr-only">
                                        Tulis pesan
                                    </label>
                                    <input
                                        id="chat-body"
                                        name="body"
                                        type="text"
                                        required
                                        maxLength={2000}
                                        autoComplete="off"
                                        enterKeyHint="send"
                                        onChange={(e) => handleInputChange(e.target.value)}
                                        onBlur={handleStopTyping}
                                        placeholder="Tulis pesan untuk pemberi/pencari gig..."
                                        aria-invalid={Boolean(errors.body)}
                                        className="min-h-12 w-full rounded-xl border border-stone-300 bg-white px-4 text-base text-stone-900 focus-visible:outline-2 focus-visible:outline-emerald-600"
                                    />
                                    {errors.body && <p className="text-xs text-rose-600">{errors.body}</p>}
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="min-h-12 shrink-0 cursor-pointer rounded-xl bg-emerald-600 px-6 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
                                >
                                    {processing ? 'Mengirim...' : 'Kirim Pesan'}
                                </button>
                            </>
                        )}
                    </Form>
                </div>
            </div>
        </AppLayout>
    );
}
