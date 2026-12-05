import { Link, usePage } from '@inertiajs/react';

import AppLayout from '@/layouts/AppLayout';
import { applicationStatusMeta, type Conversation, type SharedProps } from '@/types';

interface Props {
    conversations: Conversation[];
}

export default function Index({ conversations }: Props) {
    const user = usePage<SharedProps>().props.auth?.user ?? null;

    return (
        <AppLayout title="Chat">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                    <h1 className="text-2xl font-semibold text-stone-900 sm:text-3xl">Pesan &amp; Chat</h1>
                    <p className="mt-1 text-sm text-stone-600">
                        Diskusikan detail pekerjaan, jadwal interview, dan kesepakatan langsung secara real-time.
                    </p>
                </div>
            </div>

            {conversations.length > 0 ? (
                <div className="mt-6 space-y-3">
                    {conversations.map((conv) => {
                        const otherParticipant = conv.participants?.find((p) => p.user_id !== user?.id);
                        const myParticipant = conv.participants?.find((p) => p.user_id === user?.id);
                        const lastMessage = conv.messages?.[0] ?? null;
                        const app = conv.gig_application;
                        const badge = app ? applicationStatusMeta[app.status] : null;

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
                                className={`block rounded-2xl border bg-white p-5 shadow-xs transition hover:border-emerald-300 hover:shadow-sm ${
                                    hasUnread ? 'border-emerald-300 bg-emerald-50/30' : 'border-stone-200'
                                }`}
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div className="min-w-0 space-y-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h2 className="text-base font-semibold text-stone-900">
                                                {otherParticipant?.user?.name ?? 'Pengguna Sambilan'}
                                            </h2>
                                            {badge && (
                                                <span
                                                    className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${badge.className}`}
                                                >
                                                    {badge.label}
                                                </span>
                                            )}
                                            {hasUnread && (
                                                <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[11px] font-semibold text-white">
                                                    Pesan Baru
                                                </span>
                                            )}
                                        </div>

                                        {app?.gig && (
                                            <p className="text-xs font-medium text-emerald-700">
                                                Lowongan: {app.gig.title}
                                            </p>
                                        )}

                                        <p className="truncate text-sm text-stone-600">
                                            {lastMessage
                                                ? `${lastMessage.sender_id === user?.id ? 'Kamu: ' : ''}${lastMessage.body}`
                                                : 'Belum ada pesan. Mulai percakapan sekarang.'}
                                        </p>
                                    </div>

                                    <span className="shrink-0 text-xs font-medium text-emerald-700">Buka →</span>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            ) : (
                <div className="mt-8 rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center">
                    <p className="text-base font-medium text-stone-800">Belum ada percakapan.</p>
                    <p className="mt-1 text-sm text-stone-500">
                        Mulai chat dari halaman Progress Lamaran (Pencari Gig) atau Daftar Pelamar (Pemberi Gig).
                    </p>
                </div>
            )}
        </AppLayout>
    );
}
