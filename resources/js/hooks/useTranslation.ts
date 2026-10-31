import { useState, useEffect } from 'react';
import en from '../locales/en.json';
import am from '../locales/am.json';

const dictionaries: Record<string, any> = { en, am };

export function useTranslation() {
    const [locale, setLocale] = useState<string>(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('sheba_locale');
            if (saved === 'en' || saved === 'am') return saved;
        }
        return 'en';
    });

    const changeLocale = (newLocale: string) => {
        setLocale(newLocale);
        if (typeof window !== 'undefined') {
            localStorage.setItem('sheba_locale', newLocale);
            document.cookie = `sheba_locale=${newLocale};path=/;max-age=31536000;SameSite=Lax`;
            if (newLocale === 'am') {
                document.documentElement.lang = 'am';
                document.documentElement.classList.add('font-ethiopic');
            } else {
                document.documentElement.lang = 'en';
                document.documentElement.classList.remove('font-ethiopic');
            }
        }
    };

    const t = (key: string): string => {
        const dict = dictionaries[locale] || dictionaries.en;
        const parts = key.split('.');
        let current = dict;
        for (const part of parts) {
            if (current && typeof current === 'object' && part in current) {
                current = current[part];
            } else {
                return key;
            }
        }
        return typeof current === 'string' ? current : key;
    };

    return {
        locale,
        setLocale: changeLocale,
        t,
    };
}
