import React from 'react';
import { ClientLogo } from '@/types';
import { SafeLogo } from '@/components/shared/SafeLogo';

interface ClientMarqueeProps {
    clients: ClientLogo[];
    trustText?: string;
}

export function ClientMarquee({ clients, trustText }: ClientMarqueeProps) {
    if (!clients || clients.length === 0) {
        return null;
    }

    // Ensure one loop half is wide enough for ultra-wide monitors so -50% seamless scrolling never shows gaps
    const repeatFactor = clients.length < 4 ? 3 : clients.length < 7 ? 2 : 1;
    const baseItems: ClientLogo[] = [];
    for (let i = 0; i < repeatFactor; i++) {
        baseItems.push(...clients);
    }

    const durationSeconds = Math.max(28, baseItems.length * 4.5);

    const renderCard = (client: ClientLogo, keyPrefix: string, index: number) => {
        const inner = (
            <div className="w-[196px] sm:w-[216px] h-[138px] rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-slate-900/85 p-4 flex flex-col items-center justify-between gap-2.5 shadow-sm hover:shadow-md hover:border-brand-500/45 hover:-translate-y-0.5 transition-all duration-200 shrink-0 group">
                {/* Top: Centered Logo Container */}
                <div className="w-full h-14 rounded-xl sheba-card-gradient border border-brand-500/15 dark:border-slate-800/80 px-3 flex items-center justify-center overflow-hidden">
                    <SafeLogo
                        src={client.logo_url}
                        alt={client.name}
                        className="max-h-10 max-w-[140px] w-auto h-auto object-contain filter dark:brightness-110 transition-transform duration-200 group-hover:scale-105"
                        fallbackClassName="h-9 w-9 text-xs"
                    />
                </div>

                {/* Bottom: Centered Organization Name & Industry */}
                <div className="w-full text-center space-y-0.5 px-1">
                    <div className="font-display font-semibold text-xs sm:text-[13px] text-slate-900 dark:text-slate-100 truncate">
                        {client.name}
                    </div>
                    {client.industry && (
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                            {client.industry}
                        </div>
                    )}
                </div>
            </div>
        );

        if (client.website_url) {
            return (
                <a
                    key={`${keyPrefix}-${client.id}-${index}`}
                    href={client.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-2xl"
                    title={client.name}
                >
                    {inner}
                </a>
            );
        }

        return (
            <div key={`${keyPrefix}-${client.id}-${index}`} className="shrink-0">
                {inner}
            </div>
        );
    };

    return (
        <section className="py-12 border-y border-brand-500/15 dark:border-slate-800/80 bg-white/95 dark:bg-[#070d1a] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-7">
                <p className="text-center text-xs uppercase tracking-widest font-semibold text-slate-500 dark:text-slate-400">
                    {trustText || 'Trusted by organizations across Healthcare, Education, Hospitality, Retail & Enterprise'}
                </p>
            </div>

            <div className="relative sheba-marquee-wrapper overflow-hidden">
                {/* Soft edge fade masks */}
                <div
                    className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 z-10 bg-gradient-to-r from-white dark:from-[#070b16] to-transparent"
                    aria-hidden="true"
                />
                <div
                    className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 z-10 bg-gradient-to-l from-white dark:from-[#070b16] to-transparent"
                    aria-hidden="true"
                />

                <div
                    className="sheba-marquee-track py-1.5"
                    style={{ '--marquee-duration': `${durationSeconds}s` } as React.CSSProperties}
                >
                    <div className="flex items-center gap-4 sm:gap-5 pr-4 sm:pr-5">
                        {baseItems.map((client, idx) => renderCard(client, 'track-a', idx))}
                    </div>
                    <div className="flex items-center gap-4 sm:gap-5 pr-4 sm:pr-5" aria-hidden="true">
                        {baseItems.map((client, idx) => renderCard(client, 'track-b', idx))}
                    </div>
                </div>
            </div>
        </section>
    );
}

