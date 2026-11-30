import { useEffect, useState } from 'react';

export type Theme = 'light' | 'dark' | 'system';

export function applyBrandTextColorToDOM(hex: string) {
    if (typeof window === 'undefined' || !hex) return;
    const root = document.documentElement;
    root.style.setProperty('--brand-text', hex);
    root.style.setProperty('--brand-foreground', hex);
}

export function applyBrandColorToDOM(hex: string) {
    if (typeof window === 'undefined' || !hex) return;
    const root = document.documentElement;
    root.style.setProperty('--brand-primary', hex);
    root.style.setProperty('--brand-glow', `${hex}40`);

    const savedTextColor = localStorage.getItem('sheba_brand_text_color');
    if (savedTextColor) {
        root.style.setProperty('--brand-text', savedTextColor);
        root.style.setProperty('--brand-foreground', savedTextColor);
    } else {
        const cleanHex = hex.replace('#', '');
        const r = parseInt(cleanHex.substring(0, 2), 16) || 0;
        const g = parseInt(cleanHex.substring(2, 4), 16) || 0;
        const b = parseInt(cleanHex.substring(4, 6), 16) || 0;
        const yiq = (r * 299 + g * 587 + b * 114) / 1000;
        const fg = yiq >= 140 ? '#0f172a' : '#ffffff';
        root.style.setProperty('--brand-text', fg);
        root.style.setProperty('--brand-foreground', fg);
    }

    root.style.setProperty('--brand-50', `color-mix(in srgb, ${hex} 10%, white)`);
    root.style.setProperty('--brand-100', `color-mix(in srgb, ${hex} 20%, white)`);
    root.style.setProperty('--brand-200', `color-mix(in srgb, ${hex} 35%, white)`);
    root.style.setProperty('--brand-300', `color-mix(in srgb, ${hex} 55%, white)`);
    root.style.setProperty('--brand-400', `color-mix(in srgb, ${hex} 75%, white)`);
    root.style.setProperty('--brand-500', hex);
    root.style.setProperty('--brand-600', `color-mix(in srgb, ${hex} 85%, black)`);
    root.style.setProperty('--brand-700', `color-mix(in srgb, ${hex} 70%, black)`);
    root.style.setProperty('--brand-800', `color-mix(in srgb, ${hex} 50%, black)`);
    root.style.setProperty('--brand-900', `color-mix(in srgb, ${hex} 30%, black)`);
    root.style.removeProperty('--header-bg');
    root.style.removeProperty('--header-bg-scrolled');
    root.style.removeProperty('--header-border');
}

export function useTheme() {
    const [theme, setThemeState] = useState<Theme>(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('sheba_theme') as Theme;
            if (saved === 'light' || saved === 'dark' || saved === 'system') {
                return saved;
            }
        }
        return 'system';
    });

    const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('dark');

    const [brandColor, setBrandColorState] = useState<string>(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('sheba_brand_color');
            if (saved) return saved;
            const rootColor = getComputedStyle(document.documentElement).getPropertyValue('--brand-primary').trim();
            if (rootColor) return rootColor;
        }
        return '#107f77';
    });

    const [brandTextColor, setBrandTextColorState] = useState<string>(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('sheba_brand_text_color');
            if (saved) return saved;
            const rootText = getComputedStyle(document.documentElement).getPropertyValue('--brand-text').trim();
            if (rootText) return rootText;
        }
        return '#ffffff';
    });

    useEffect(() => {
        const root = document.documentElement;

        const applyTheme = () => {
            const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            const isDark = theme === 'dark' || (theme === 'system' && systemDark);

            if (isDark) {
                root.classList.add('dark');
                root.setAttribute('data-theme', 'dark');
                setResolvedTheme('dark');
            } else {
                root.classList.remove('dark');
                root.setAttribute('data-theme', 'light');
                setResolvedTheme('light');
            }
        };

        applyTheme();

        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const mediaListener = () => {
            if (theme === 'system') {
                applyTheme();
            }
        };
        mediaQuery.addEventListener('change', mediaListener);

        const handleCustomThemeEvent = (e: Event) => {
            const customEvent = e as CustomEvent<{ theme: Theme }>;
            if (customEvent.detail?.theme && customEvent.detail.theme !== theme) {
                setThemeState(customEvent.detail.theme);
            }
        };

        const handleCustomBrandEvent = (e: Event) => {
            const customEvent = e as CustomEvent<{ color: string }>;
            if (customEvent.detail?.color) {
                setBrandColorState(customEvent.detail.color);
                applyBrandColorToDOM(customEvent.detail.color);
            }
        };

        const handleCustomBrandTextEvent = (e: Event) => {
            const customEvent = e as CustomEvent<{ color: string }>;
            if (customEvent.detail?.color) {
                setBrandTextColorState(customEvent.detail.color);
                applyBrandTextColorToDOM(customEvent.detail.color);
            }
        };

        window.addEventListener('sheba:theme-change', handleCustomThemeEvent);
        window.addEventListener('sheba:brand-change', handleCustomBrandEvent);
        window.addEventListener('sheba:brand-text-change', handleCustomBrandTextEvent);

        if (brandColor) {
            applyBrandColorToDOM(brandColor);
        }
        if (brandTextColor) {
            applyBrandTextColorToDOM(brandTextColor);
        }

        return () => {
            mediaQuery.removeEventListener('change', mediaListener);
            window.removeEventListener('sheba:theme-change', handleCustomThemeEvent);
            window.removeEventListener('sheba:brand-change', handleCustomBrandEvent);
            window.removeEventListener('sheba:brand-text-change', handleCustomBrandTextEvent);
        };
    }, [theme, brandColor, brandTextColor]);

    const changeTheme = (newTheme: Theme) => {
        setThemeState(newTheme);
        if (typeof window !== 'undefined') {
            localStorage.setItem('sheba_theme', newTheme);
            document.cookie = `sheba_theme=${newTheme};path=/;max-age=31536000;SameSite=Lax`;
            window.dispatchEvent(new CustomEvent('sheba:theme-change', { detail: { theme: newTheme } }));
        }
    };

    const changeBrandColor = (hex: string) => {
        setBrandColorState(hex);
        if (typeof window !== 'undefined') {
            applyBrandColorToDOM(hex);
            localStorage.setItem('sheba_brand_color', hex);
            document.cookie = `sheba_brand_color=${hex};path=/;max-age=31536000;SameSite=Lax`;
            window.dispatchEvent(new CustomEvent('sheba:brand-change', { detail: { color: hex } }));
        }
    };

    const changeBrandTextColor = (hex: string) => {
        setBrandTextColorState(hex);
        if (typeof window !== 'undefined') {
            applyBrandTextColorToDOM(hex);
            localStorage.setItem('sheba_brand_text_color', hex);
            document.cookie = `sheba_brand_text_color=${hex};path=/;max-age=31536000;SameSite=Lax`;
            window.dispatchEvent(new CustomEvent('sheba:brand-text-change', { detail: { color: hex } }));
        }
    };

    return {
        theme,
        resolvedTheme,
        setTheme: changeTheme,
        brandColor,
        setBrandColor: changeBrandColor,
        brandTextColor,
        setBrandTextColor: changeBrandTextColor,
    };
}
