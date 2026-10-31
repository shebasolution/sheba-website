import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ShieldCheck, Cookie } from 'lucide-react';

export function CookieConsent() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem('sheba_cookie_consent');
        if (!consent) {
            const timer = setTimeout(() => setVisible(true), 1200);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('sheba_cookie_consent', 'accepted');
        setVisible(false);
    };

    const handleDecline = () => {
        localStorage.setItem('sheba_cookie_consent', 'declined');
        setVisible(false);
    };

    if (!visible) return null;

    return (
        <div className="fixed bottom-20 lg:bottom-6 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md z-50 rounded-2xl border border-slate-200 dark:border-amber-500/30 bg-white/95 dark:bg-[#0b0f1d]/95 p-5 shadow-2xl backdrop-blur-2xl text-xs text-slate-700 dark:text-slate-300">
            <div className="flex items-start gap-3">
                <div className="h-9 w-9 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center shrink-0">
                    <Cookie className="h-5 w-5" />
                </div>
                <div>
                    <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mb-1">
                        Privacy & Cookies
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-[11px]">
                        We respect your privacy. We use essential cookies to maintain security, session state, and anonymous performance analytics. No third-party data selling.
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                        <Button type="button" variant="gold" size="sm" onClick={handleAccept}>
                            Accept All
                        </Button>
                        <Button type="button" variant="ghost" size="sm" onClick={handleDecline}>
                            Essential Only
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
