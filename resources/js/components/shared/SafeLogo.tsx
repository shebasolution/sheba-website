import React, { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { toUrl } from '@/lib/url';

interface SafeLogoProps {
    src?: string | null;
    alt: string;
    className?: string;
    fallbackClassName?: string;
    fallbackText?: string;
}

/**
 * Renders an organization or brand logo safely with proper subdirectory URL resolution,
 * aspect-ratio preservation (`object-contain`), and a clean monogram fallback if unavailable.
 */
export function SafeLogo({
    src,
    alt,
    className,
    fallbackClassName,
    fallbackText,
}: SafeLogoProps) {
    const resolvedSrc = toUrl(src);
    const [hasError, setHasError] = useState(false);

    useEffect(() => {
        setHasError(false);
    }, [resolvedSrc]);

    const initial = (fallbackText || alt || 'S').trim().charAt(0).toUpperCase() || 'S';

    if (!resolvedSrc || hasError) {
        return (
            <div
                aria-label={alt}
                className={cn(
                    'flex items-center justify-center rounded-xl border border-brand-500/25 bg-brand-500/10 font-display font-bold text-brand-600 dark:text-brand-400 select-none shrink-0',
                    fallbackClassName || 'h-10 w-10 text-sm'
                )}
            >
                {initial}
            </div>
        );
    }

    return (
        <img
            src={resolvedSrc}
            alt={alt}
            loading="lazy"
            onError={() => setHasError(true)}
            className={cn('object-contain select-none', className)}
        />
    );
}

