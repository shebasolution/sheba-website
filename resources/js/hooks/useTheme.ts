import { useEffect, useState } from 'react';

export type Theme = 'light' | 'dark' | 'system';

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
        return '#f59e0b';
    });

    useEffect(() => {
        const root = document.documentElement;

        const applyTheme = () => {
            const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            const isDark = theme === 'dark' || (theme === 'system' && systemDark);

            if (isDark) {
                root.classList.add('dark');
                setResolvedTheme('dark');
            } else {
                root.classList.remove('dark');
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
            }
        };

        window.addEventListener('sheba:theme-change', handleCustomThemeEvent);
        window.addEventListener('sheba:brand-change', handleCustomBrandEvent);

        return () => {
            mediaQuery.removeEventListener('change', mediaListener);
            window.removeEventListener('sheba:theme-change', handleCustomThemeEvent);
            window.removeEventListener('sheba:brand-change', handleCustomBrandEvent);
        };
    }, [theme]);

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
            document.documentElement.style.setProperty('--brand-primary', hex);
            document.documentElement.style.setProperty('--brand-glow', `${hex}40`);
            localStorage.setItem('sheba_brand_color', hex);
            window.dispatchEvent(new CustomEvent('sheba:brand-change', { detail: { color: hex } }));
        }
    };

    return {
        theme,
        resolvedTheme,
        setTheme: changeTheme,
        brandColor,
        setBrandColor: changeBrandColor,
    };
}
