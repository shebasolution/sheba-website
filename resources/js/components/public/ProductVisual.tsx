import React, { useEffect, useState } from 'react';
import { Product } from '@/types';
import { toUrl } from '@/lib/url';
import {
    CreditCard,
    Scissors,
    GraduationCap,
    Pill,
    Building2,
    UserPlus,
    Dumbbell,
    QrCode,
    CheckCircle2,
    Box,
    Sparkles,
} from 'lucide-react';

interface ProductVisualProps {
    product: Product;
    className?: string;
}

const iconConfig: Record<string, { Icon: React.ComponentType<{ className?: string }>; label: string }> = {
    'sheba-card': { Icon: CreditCard, label: 'NFC & QR Digital Profile' },
    'sheba-salon': { Icon: Scissors, label: 'Booking & Commission Suite' },
    'sheba-school': { Icon: GraduationCap, label: 'Academic & Parent Portal' },
    'sheba-pharmacy': { Icon: Pill, label: 'Dispensary & Inventory POS' },
    'sheba-hotel': { Icon: Building2, label: 'Reservations & Front Desk' },
    'sheba-recruitment': { Icon: UserPlus, label: 'Talent Pipeline Platform' },
    'sheba-gym': { Icon: Dumbbell, label: 'Access & Membership Engine' },
};

export function ProductVisual({ product, className = '' }: ProductVisualProps) {
    const resolvedUrl = toUrl(product.image_url);
    const [imgFailed, setImgFailed] = useState(false);

    useEffect(() => {
        setImgFailed(false);
    }, [resolvedUrl]);

    if (resolvedUrl && !imgFailed) {
        return (
            <div className={`relative overflow-hidden sheba-card-gradient ${className}`}>
                <img
                    src={resolvedUrl}
                    alt={product.name}
                    loading="lazy"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none"
                    aria-hidden="true"
                />
            </div>
        );
    }

    const config = iconConfig[product.slug] || { Icon: Box, label: product.category };
    const { Icon, label } = config;
    const isCard = product.slug === 'sheba-card';

    return (
        <div
            className={`relative overflow-hidden sheba-card-gradient border-b border-brand-500/15 dark:border-slate-800/90 flex flex-col justify-between p-5 select-none ${className}`}
        >
            {/* Subtle luminous corner glow & architectural dot pattern */}
            <div
                className="absolute -top-12 -right-10 w-40 h-40 rounded-full blur-2xl opacity-25 dark:opacity-30 pointer-events-none"
                style={{ backgroundColor: '#06b6d4' }}
                aria-hidden="true"
            />
            <div
                className="absolute -bottom-14 -left-10 w-36 h-36 rounded-full blur-2xl opacity-20 dark:opacity-25 pointer-events-none"
                style={{ backgroundColor: 'var(--brand-primary, #107f77)' }}
                aria-hidden="true"
            />
            <div
                className="absolute inset-0 sheba-dot-pattern opacity-40 dark:opacity-25 pointer-events-none"
                aria-hidden="true"
            />

            {/* Top bar: Category pill & indicator */}
            <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/85 dark:bg-slate-900/75 backdrop-blur-md border border-brand-500/20 text-[10px] font-semibold uppercase tracking-wider text-brand-700 dark:text-brand-300 shadow-2xs">
                    <Sparkles className="w-3 h-3 text-brand-500 shrink-0" />
                    <span className="truncate max-w-[150px]">
                        {product.category.split('&')[0].trim()}
                    </span>
                </span>

                <div className="h-7 w-7 rounded-lg bg-white/85 dark:bg-slate-900/75 backdrop-blur-md border border-brand-500/20 flex items-center justify-center text-brand-600 dark:text-brand-300 shadow-2xs">
                    {isCard ? <QrCode className="h-3.5 w-3.5" /> : <span className="h-2 w-2 rounded-full bg-brand-500" />}
                </div>
            </div>

            {/* Centerpiece: Gradient icon emblem + platform summary */}
            <div className="relative z-10 flex items-center gap-3.5 my-auto py-2">
                <div
                    className="h-14 w-14 rounded-2xl shadow-md flex items-center justify-center shrink-0 text-white group-hover:scale-105 transition-transform duration-300"
                    style={{
                        background:
                            'linear-gradient(135deg, var(--brand-primary, #107f77) 0%, #06b6d4 100%)',
                        boxShadow: '0 8px 20px -6px var(--brand-glow, rgba(16, 127, 119, 0.4))',
                    }}
                >
                    <Icon className="h-7 w-7" />
                </div>

                <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="text-[11px] font-semibold text-brand-700 dark:text-cyan-300 truncate">
                        {label}
                    </div>
                    <div className="font-display font-bold text-base text-slate-900 dark:text-white leading-tight truncate">
                        {product.name}
                    </div>
                </div>
            </div>

            {/* Bottom floating feature pills */}
            <div className="relative z-10 flex flex-wrap gap-1.5">
                {product.highlights && product.highlights.length > 0 ? (
                    product.highlights.slice(0, 2).map((h) => (
                        <span
                            key={h}
                            className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-700 dark:text-slate-200 bg-white/85 dark:bg-slate-900/75 backdrop-blur-sm border border-brand-500/15 dark:border-slate-700/80 px-2.5 py-1 rounded-lg shadow-2xs truncate max-w-full"
                        >
                            <CheckCircle2 className="h-2.5 w-2.5 text-brand-500 shrink-0" />
                            <span className="truncate">{h}</span>
                        </span>
                    ))
                ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-700 dark:text-slate-200 bg-white/85 dark:bg-slate-900/75 border border-brand-500/15 dark:border-slate-700/80 px-2.5 py-1 rounded-lg">
                        <CheckCircle2 className="h-2.5 w-2.5 text-brand-500 shrink-0" />
                        <span>Sheba Platform</span>
                    </span>
                )}
            </div>
        </div>
    );
}
