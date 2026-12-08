import { motion, useScroll, useTransform } from 'framer-motion';
import type { RefObject } from 'react';

import employerHiringImg from '../../../images/landing/employer-hiring.svg';
import heroCrowdImg from '../../../images/landing/ilustrasi_hero.webp';
import seekerFreelancerImg from '../../../images/landing/seeker-freelancer.svg';

export function SambilanMark({ className = 'size-7' }: { className?: string }) {
    return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
            <circle cx="16" cy="8.5" r="4.5" fill="currentColor" />
            <circle cx="16" cy="23.5" r="4.5" fill="currentColor" />
            <circle cx="8.5" cy="16" r="4.5" fill="currentColor" />
            <circle cx="23.5" cy="16" r="4.5" fill="currentColor" />
            <circle cx="16" cy="16" r="2.2" fill="white" />
        </svg>
    );
}

export function TrustAvatars() {
    const avatars = [
        { initials: 'SM', bg: 'bg-emerald-600' },
        { initials: 'RP', bg: 'bg-sky-600' },
        { initials: 'NA', bg: 'bg-indigo-600' },
    ];

    return (
        <span className="flex -space-x-2" aria-hidden="true">
            {avatars.map((a) => (
                <span
                    key={a.initials}
                    className={`inline-flex size-7 items-center justify-center rounded-full text-[10px] font-bold text-white ring-2 ring-white ${a.bg}`}
                >
                    {a.initials}
                </span>
            ))}
        </span>
    );
}

export function HeroCrowdBackground({ targetRef }: { targetRef?: RefObject<HTMLElement | null> }) {
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ['start start', 'end start'],
    });
    const y = useTransform(scrollYProgress, [0, 1], [0, 48]);
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

    return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            <motion.img
                src={heroCrowdImg}
                alt=""
                width={1920}
                height={1072}
                fetchPriority="high"
                decoding="async"
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                style={{ y, scale }}
                className="absolute inset-x-0 bottom-0 h-auto w-full object-cover object-bottom will-change-transform"
            />
            <div className="absolute inset-x-0 top-0 h-[46%] bg-gradient-to-b from-[#cbe7ee] via-[#cbe7ee]/60 to-[#cbe7ee]/0" />
        </div>
    );
}

export function SeekerCardIllustration() {
    return (
        <div className="flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-sky-50 to-emerald-50 p-4">
            <img
                src={seekerFreelancerImg}
                alt="Ilustrasi pencari side gig bekerja fleksibel"
                className="h-full w-auto object-contain transition-transform duration-500 group-hover:scale-105"
            />
        </div>
    );
}

export function EmployerCardIllustration() {
    return (
        <div className="flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-50 to-sky-50 p-4">
            <img
                src={employerHiringImg}
                alt="Ilustrasi pemberi side gig merekrut kandidat"
                className="h-full w-auto object-contain transition-transform duration-500 group-hover:scale-105"
            />
        </div>
    );
}
