import { Link } from '@inertiajs/react';

import { cn } from '@/lib/utils';

interface SambilanFooterProps {
    className?: string;
}

function LinkedInIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
    );
}

function InstagramIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4"
            aria-hidden="true"
        >
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
    );
}

function TikTokIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
        </svg>
    );
}

export default function SambilanFooter({ className }: SambilanFooterProps) {
    return (
        <footer className={cn('w-full px-3 pt-4 sm:px-5', className)}>
            <div className="relative w-full overflow-hidden rounded-t-[24px] bg-[#4B6BFB] text-white shadow-panel ring-1 ring-black/5 dark:bg-[#3A54D4] dark:ring-white/10 sm:rounded-t-[32px]">
                {/* Top 3-column info grid */}
                <div className="relative z-10 mx-auto grid max-w-6xl gap-9 px-6 pt-12 pb-8 sm:grid-cols-3 sm:gap-8 sm:px-10 sm:pt-16 sm:pb-12">
                    {/* Column 1 */}
                    <div className="space-y-4">
                        <span className="inline-flex items-center rounded-full bg-[#F5F2EB] px-3.5 py-1 text-xs font-semibold tracking-tight text-slate-900">
                            lagi cari sambilan?
                        </span>
                        <div className="flex flex-col items-start gap-1.5">
                            <Link
                                href="/gigs"
                                className="text-lg font-bold tracking-[-0.02em] text-white transition-opacity hover:opacity-80 sm:text-xl"
                            >
                                jelajahi sambilan aktif
                            </Link>
                            <Link
                                href="/untuk-pemberi-gig"
                                className="text-base font-semibold tracking-[-0.015em] text-white/85 transition-opacity hover:text-white"
                            >
                                atau pasang lowongan →
                            </Link>
                            <div className="flex flex-wrap gap-x-4 gap-y-1 pt-2 text-xs font-medium text-white/80">
                                <Link href="/cara-kerja" className="hover:text-white hover:underline">
                                    Cara Kerja
                                </Link>
                                <Link href="/tentang" className="hover:text-white hover:underline">
                                    Tentang
                                </Link>
                                <Link href="/bantuan" className="hover:text-white hover:underline">
                                    Bantuan &amp; FAQ
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Column 2 */}
                    <div className="space-y-4">
                        <span className="inline-flex items-center rounded-full bg-[#F5F2EB] px-3.5 py-1 text-xs font-semibold tracking-tight text-slate-900">
                            wilayah
                        </span>
                        <div className="space-y-2.5">
                            <p className="text-lg leading-snug font-bold tracking-[-0.02em] text-white sm:text-xl">
                                Soloraya &amp;
                                <br />
                                Remote se-Indonesia
                            </p>
                            <Link
                                href="/gigs"
                                className="inline-block text-xs font-semibold text-white/90 underline decoration-white/60 underline-offset-4 transition hover:text-white hover:decoration-white"
                            >
                                Lihat Semua Lowongan
                            </Link>
                        </div>
                    </div>

                    {/* Column 3 */}
                    <div className="space-y-4">
                        <span className="inline-flex items-center rounded-full bg-[#F5F2EB] px-3.5 py-1 text-xs font-semibold tracking-tight text-slate-900">
                            kontak
                        </span>
                        <div className="space-y-2">
                            <div className="flex flex-col items-start gap-0.5">
                                <a
                                    href="mailto:halo@sambilan.id"
                                    className="text-lg font-bold tracking-[-0.02em] text-white transition-opacity hover:opacity-80 sm:text-xl"
                                >
                                    halo@sambilan.id
                                </a>
                                <Link
                                    href="/chat"
                                    className="text-lg font-bold tracking-[-0.02em] text-white transition-opacity hover:opacity-80 sm:text-xl"
                                >
                                    kirim chat langsung*
                                </Link>
                            </div>
                            <p className="text-[11px] leading-relaxed text-white/75">
                                *respon cepat via chat real-time di dalam aplikasi.
                            </p>
                            <div className="flex items-center gap-2.5 pt-1.5">
                                <a
                                    href="https://linkedin.com"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="LinkedIn Sambilan"
                                    className="inline-flex size-8 items-center justify-center rounded-lg bg-white/15 text-white transition hover:scale-105 hover:bg-white/25"
                                >
                                    <LinkedInIcon />
                                </a>
                                <a
                                    href="https://instagram.com"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="Instagram Sambilan"
                                    className="inline-flex size-8 items-center justify-center rounded-lg bg-white/15 text-white transition hover:scale-105 hover:bg-white/25"
                                >
                                    <InstagramIcon />
                                </a>
                                <a
                                    href="https://tiktok.com"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="TikTok Sambilan"
                                    className="inline-flex size-8 items-center justify-center rounded-lg bg-white/15 text-white transition hover:scale-105 hover:bg-white/25"
                                >
                                    <TikTokIcon />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom oversized retro script wordmark + playful die-cut stickers */}
                <div className="relative mt-2 w-full pt-8 select-none sm:pt-12">
                    <div
                        aria-hidden="true"
                        style={{ fontFamily: "'Shrikhand', Georgia, serif" }}
                        className="w-full translate-y-[16%] text-center text-[19.5vw] leading-[0.74] font-normal tracking-[-0.03em] text-[#F5F2EB] sm:text-[18.5vw] lg:text-[17.5vw]"
                    >
                        sambilan
                    </div>

                    {/* Sticker 1: Orange starburst "BAM" (bottom-left) */}
                    <svg
                        viewBox="0 0 110 80"
                        aria-hidden="true"
                        className="pointer-events-auto absolute bottom-[12%] left-[2%] w-14 -rotate-12 drop-shadow-sm transition-transform duration-300 hover:scale-110 hover:-rotate-6 sm:w-20"
                    >
                        <path
                            d="M55 4 L66 22 L92 12 L82 35 L106 44 L80 54 L90 74 L62 64 L52 78 L42 62 L14 72 L26 50 L4 38 L29 31 L20 10 L46 23 Z"
                            fill="#F36D3D"
                            stroke="#F5F2EB"
                            strokeWidth="3.5"
                            strokeLinejoin="round"
                        />
                        <text
                            x="55"
                            y="46"
                            textAnchor="middle"
                            fill="#F5F2EB"
                            fontSize="11"
                            fontWeight="800"
                            fontFamily="Figtree, sans-serif"
                            letterSpacing="0.03em"
                        >
                            SAMBILAN
                        </text>
                    </svg>

                    {/* Sticker 2: Periwinkle smiley circle (upper-left) */}
                    <svg
                        viewBox="0 0 88 88"
                        aria-hidden="true"
                        className="pointer-events-auto absolute top-[6%] left-[19%] w-12 rotate-6 drop-shadow-sm transition-transform duration-300 hover:scale-110 hover:rotate-12 sm:w-20"
                    >
                        <circle cx="44" cy="44" r="39" fill="#82A0FF" stroke="#F5F2EB" strokeWidth="3.5" />
                        <circle cx="44" cy="44" r="33" fill="none" stroke="#F5F2EB" strokeWidth="1.5" opacity="0.65" />
                        <ellipse cx="34" cy="34" rx="3" ry="6.5" fill="#F5F2EB" />
                        <ellipse cx="54" cy="34" rx="3" ry="6.5" fill="#F5F2EB" />
                        <path
                            d="M27 49 C32 62, 56 62, 61 49"
                            fill="none"
                            stroke="#F5F2EB"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                        />
                    </svg>

                    {/* Sticker 3: Burgundy sparkling heart (center) */}
                    <svg
                        viewBox="0 0 96 84"
                        aria-hidden="true"
                        className="pointer-events-auto absolute top-[24%] left-[42%] w-12 -rotate-6 drop-shadow-sm transition-transform duration-300 hover:scale-110 hover:rotate-3 sm:w-18"
                    >
                        <path
                            d="M48 74 C44 70, 14 50, 14 29 C14 16, 24 8, 35 8 C42 8, 46 12, 48 16 C50 12, 54 8, 61 8 C72 8, 82 16, 82 29 C82 50, 52 70, 48 74 Z"
                            fill="#9E2D4C"
                            stroke="#F5F2EB"
                            strokeWidth="5"
                            strokeLinejoin="round"
                        />
                        <path d="M21 20 L23 13 L25 20 L32 22 L25 24 L23 31 L21 24 L14 22 Z" fill="#F5F2EB" />
                        <path d="M73 48 L74.5 43 L76 48 L81 49.5 L76 51 L74.5 56 L73 51 L68 49.5 Z" fill="#F5F2EB" />
                    </svg>

                    {/* Sticker 4: Mars-green heart-hands (lower-center) */}
                    <svg
                        viewBox="0 0 100 68"
                        aria-hidden="true"
                        className="pointer-events-auto absolute bottom-[10%] left-[50%] hidden w-16 rotate-3 drop-shadow-sm transition-transform duration-300 hover:scale-110 hover:-rotate-3 sm:block sm:w-20"
                    >
                        <path
                            d="M50 58 C24 58, 10 42, 12 28 C14 14, 28 8, 40 16 L50 24 L60 16 C72 8, 86 14, 88 28 C90 42, 76 58, 50 58 Z"
                            fill="#008C8D"
                            stroke="#F5F2EB"
                            strokeWidth="4.5"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M50 47 C42 41, 34 34, 34 27 C34 22, 38 19, 43 19 C46 19, 49 21, 50 24 C51 21, 54 19, 57 19 C62 19, 66 22, 66 27 C66 34, 58 41, 50 47 Z"
                            fill="none"
                            stroke="#F5F2EB"
                            strokeWidth="2.8"
                            strokeLinejoin="round"
                        />
                    </svg>

                    {/* Sticker 5: Pink "100" underlined (upper-right-center) */}
                    <svg
                        viewBox="0 0 112 86"
                        aria-hidden="true"
                        className="pointer-events-auto absolute top-[-6%] left-[57%] w-14 -rotate-12 drop-shadow-sm transition-transform duration-300 hover:scale-110 hover:-rotate-3 sm:w-22"
                    >
                        <rect
                            x="6"
                            y="8"
                            width="100"
                            height="70"
                            rx="22"
                            fill="#F5A3D8"
                            stroke="#F5F2EB"
                            strokeWidth="4"
                        />
                        <text
                            x="56"
                            y="49"
                            textAnchor="middle"
                            fill="#8C1D4E"
                            fontSize="30"
                            fontWeight="900"
                            fontStyle="italic"
                            fontFamily="Figtree, sans-serif"
                        >
                            100
                        </text>
                        <path
                            d="M24 58 L88 56 M28 66 L84 64"
                            stroke="#8C1D4E"
                            strokeWidth="4.5"
                            strokeLinecap="round"
                        />
                    </svg>

                    {/* Sticker 6: Ink camera/spark badge (right) */}
                    <svg
                        viewBox="0 0 96 84"
                        aria-hidden="true"
                        className="pointer-events-auto absolute top-[22%] right-[12%] w-12 rotate-12 drop-shadow-sm transition-transform duration-300 hover:scale-110 hover:rotate-3 sm:w-20"
                    >
                        <rect
                            x="14"
                            y="24"
                            width="68"
                            height="48"
                            rx="14"
                            fill="#121615"
                            stroke="#F5F2EB"
                            strokeWidth="4.5"
                        />
                        <path
                            d="M34 24 L40 13 L56 13 L62 24"
                            fill="#121615"
                            stroke="#F5F2EB"
                            strokeWidth="4.5"
                            strokeLinejoin="round"
                        />
                        <circle cx="48" cy="48" r="13" fill="none" stroke="#F5F2EB" strokeWidth="3.5" />
                        <circle cx="48" cy="48" r="5" fill="#F5F2EB" />
                        <circle cx="67" cy="36" r="3" fill="#F5F2EB" />
                    </svg>

                    {/* Bottom-right legal + credit pill */}
                    <div className="absolute right-4 bottom-3 z-20 flex flex-wrap items-center gap-2 sm:right-6 sm:bottom-4">
                        <Link
                            href="/syarat-ketentuan"
                            className="hidden rounded-full bg-[#121615]/80 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#F5F2EB]/90 transition hover:bg-[#121615] sm:inline-flex"
                        >
                            syarat
                        </Link>
                        <Link
                            href="/kebijakan-privasi"
                            className="hidden rounded-full bg-[#121615]/80 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#F5F2EB]/90 transition hover:bg-[#121615] sm:inline-flex"
                        >
                            privasi
                        </Link>
                        <span className="inline-flex items-center rounded-full bg-[#121615] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-tight text-[#F5F2EB] shadow-xs">
                            &copy; {new Date().getFullYear()} sambilan
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
