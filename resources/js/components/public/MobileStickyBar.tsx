import React from 'react';
import { Link } from '@inertiajs/react';
import { Phone, MessageSquare, Sparkles } from 'lucide-react';

export function MobileStickyBar() {
    return (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#070a10]/95 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 p-2.5 px-4 shadow-xl">
            <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
                <a
                    href="tel:+251911000000"
                    className="flex flex-col items-center justify-center py-1.5 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                    <Phone className="h-4 w-4 text-amber-500 mb-0.5" />
                    <span className="text-[11px] font-semibold">Call Us</span>
                </a>

                <a
                    href="https://wa.me/251911000000?text=Hello%20Sheba%20Solutions,%20I%20would%20like%20to%20discuss%20a%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center py-1.5 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                    <MessageSquare className="h-4 w-4 text-emerald-500 mb-0.5" />
                    <span className="text-[11px] font-semibold">WhatsApp</span>
                </a>

                <Link
                    href="/quote"
                    className="flex flex-col items-center justify-center py-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20 active:scale-95 transition-all"
                >
                    <Sparkles className="h-4 w-4 mb-0.5" />
                    <span className="text-[11px]">Get Quote</span>
                </Link>
            </div>
        </div>
    );
}
