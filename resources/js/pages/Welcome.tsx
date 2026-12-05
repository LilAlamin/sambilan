import { Link } from '@inertiajs/react';

import GigCard from '../components/GigCard';
import AppLayout from '../layouts/AppLayout';
import type { Category, Gig } from '../types';

interface Props {
    featuredGigs: Gig[];
    categories: Category[];
    openGigsCount: number;
}

export default function Welcome({ featuredGigs, categories, openGigsCount }: Props) {
    return (
        <AppLayout title="Cari & Pasang Side Gig">
            <section className="rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-900 px-6 py-12 text-white shadow-sm sm:px-10 sm:py-16">
                <div className="max-w-3xl">
                    <span className="inline-flex items-center rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-medium text-emerald-100 ring-1 ring-emerald-300/30">
                        {openGigsCount} side gig aktif siap dilamar
                    </span>
                    <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
                        Kerja sambilan fleksibel — dari kru event hingga proyek remote.
                    </h1>
                    <p className="mt-4 text-base leading-relaxed text-emerald-100/90 sm:text-lg">
                        Sambilan mempertemukan pencari penghasilan tambahan dengan pemilik usaha dan penyelenggara
                        proyek. Satu akun untuk melamar side gig maupun merekrut pekerja harian.
                    </p>

                    <search className="mt-7">
                        <form action="/gigs" method="get" className="flex flex-col gap-3 sm:flex-row sm:items-center">
                            <label htmlFor="hero-search" className="sr-only">
                                Cari pekerjaan sambilan
                            </label>
                            <input
                                id="hero-search"
                                name="q"
                                type="search"
                                spellCheck={false}
                                enterKeyHint="search"
                                placeholder="Cari barista, kru event, desain, admin..."
                                className="min-h-12 flex-1 rounded-xl border border-white/20 bg-white px-4 text-base text-stone-900 placeholder:text-stone-400 focus-visible:outline-2 focus-visible:outline-emerald-300"
                            />
                            <button
                                type="submit"
                                className="min-h-12 cursor-pointer rounded-xl bg-amber-400 px-6 text-sm font-semibold text-stone-950 transition hover:bg-amber-300"
                            >
                                Cari Side Gig
                            </button>
                        </form>
                    </search>
                </div>
            </section>

            <section className="mt-10 grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-emerald-200 bg-white p-6">
                    <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                        Interface Pencari Gig
                    </span>
                    <h2 className="mt-3 text-xl font-semibold text-stone-900">
                        Cari penghasilan tambahan sesuai waktumu
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">
                        Filter lowongan onsite dekat lokasimu atau remote dari rumah, lihat kisaran bayaran secara
                        transparan, dan lamar dalam satu menit.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                        <Link
                            href="/gigs"
                            className="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                        >
                            Jelajahi Lowongan
                        </Link>
                        <Link
                            href="/register"
                            className="rounded-xl border border-stone-300 px-4 py-2.5 text-sm font-medium text-stone-800 transition hover:bg-stone-50"
                        >
                            Daftar Pencari Gig
                        </Link>
                    </div>
                </div>

                <div className="rounded-2xl border border-indigo-200 bg-white p-6">
                    <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-800">
                        Interface Pemberi Gig
                    </span>
                    <h2 className="mt-3 text-xl font-semibold text-stone-900">
                        Butuh bantuan cepat untuk event, toko, atau proyek?
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">
                        Pasang lowongan harian, per jam, atau borongan. Tinjau profil pelamar dan pilih kandidat terbaik
                        langsung dari dashboard.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                        <Link
                            href="/employer/gigs/create"
                            className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                        >
                            Pasang Side Gig
                        </Link>
                        <Link
                            href="/register"
                            className="rounded-xl border border-stone-300 px-4 py-2.5 text-sm font-medium text-stone-800 transition hover:bg-stone-50"
                        >
                            Daftar Pemberi Gig
                        </Link>
                    </div>
                </div>
            </section>

            {categories.length > 0 && (
                <section className="mt-10">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-semibold text-stone-900">Kategori Populer</h2>
                        <Link href="/gigs" className="text-sm font-medium text-emerald-700 hover:underline">
                            Lihat semua
                        </Link>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                        {categories.map((cat) => (
                            <Link
                                key={cat.id}
                                href={`/gigs?category=${encodeURIComponent(cat.slug)}`}
                                className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-900"
                            >
                                {cat.name}
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            <section className="mt-12">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-stone-900">Side Gig Terbaru</h2>
                        <p className="text-sm text-stone-600">
                            Gabungan pekerjaan lokal di lapangan dan proyek digital remote.
                        </p>
                    </div>
                    <Link
                        href="/gigs"
                        className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 hover:bg-stone-50"
                    >
                        Semua Lowongan →
                    </Link>
                </div>

                {featuredGigs.length > 0 ? (
                    <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {featuredGigs.map((gig) => (
                            <GigCard key={gig.id} gig={gig} />
                        ))}
                    </div>
                ) : (
                    <div className="mt-5 rounded-2xl border border-dashed border-stone-300 bg-white p-8 text-center text-sm text-stone-600">
                        Belum ada lowongan aktif saat ini.
                    </div>
                )}
            </section>
        </AppLayout>
    );
}
