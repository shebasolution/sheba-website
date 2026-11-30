import React, { useEffect, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { PageProps } from '@/types';
import { cn } from '@/lib/utils';
import { toUrl } from '@/lib/url';

export function Logo({ className, isCompact = false }: { className?: string; isCompact?: boolean }) {
    const page = usePage<PageProps>();
    const company = page.props?.company;
    const logoUrl = company?.logo;
    const siteName = company?.name || 'Sheba Solutions';
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        setImageError(false);
    }, [logoUrl]);

    // If logo is available and hasn't failed to load, render uploaded logo
    if (logoUrl && !imageError) {
        return (
            <Link href="/" className={cn('inline-flex items-center group select-none', className)}>
                <img
                    src={toUrl(logoUrl)}
                    alt={siteName}
                    onError={() => setImageError(true)}
                    className={cn(
                        'w-auto object-contain filter dark:brightness-110 group-hover:opacity-90 transition-opacity',
                        isCompact ? 'h-7 max-w-[130px]' : 'h-8 sm:h-9 max-w-[180px] sm:max-w-[220px]'
                    )}
                />
            </Link>
        );
    }

    return (
        <Link href="/" className={cn('inline-flex items-center gap-2.5 group select-none', className)}>
            {/* Celestial Sheba Geometric Symbol */}
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 via-brand-500 to-brand-600 shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform duration-300">
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-[var(--brand-foreground,#ffffff)]"
                >
                    {/* Stylized Queen of Sheba Crown / Neural Node Motif */}
                    <path
                        d="M4 18L5.5 8L9.5 13L12 6L14.5 13L18.5 8L20 18H4Z"
                        fill="currentColor"
                        fillOpacity="0.9"
                    />
                    <circle cx="12" cy="5" r="1.5" fill="currentColor" />
                    <circle cx="5.5" cy="7" r="1.5" fill="currentColor" />
                    <circle cx="18.5" cy="7" r="1.5" fill="currentColor" />
                </svg>
                {/* Subtle cybernetic corner accent */}
                <div className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-cyan-400 border border-slate-950 shadow-xs" />
            </div>

            {!isCompact && (
                <div className="flex flex-col">
                    <span className="font-display text-lg font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
                        SHEBA<span className="text-brand-500">.</span>
                    </span>
                    <span className="text-[10px] tracking-widest font-semibold text-slate-500 dark:text-slate-400 uppercase leading-none mt-0.5">
                        SOLUTIONS
                    </span>
                </div>
            )}
        </Link>
    );
}
