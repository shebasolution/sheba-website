import React from 'react';
import { usePage } from '@inertiajs/react';
import { PageProps } from '@/types';
import { MessageCircle } from 'lucide-react';

export function WhatsAppFloatingButton() {
    const { company } = usePage<PageProps>().props;
    const rawWhatsapp = company?.whatsapp || '251911000000';
    const digits = rawWhatsapp.replace(/[^0-9]/g, '') || '251911000000';
    const companyName = company?.name || 'Sheba Solutions';

    return (
        <a
            href={`https://wa.me/${digits}?text=${encodeURIComponent(`Hello ${companyName}, I would like to discuss a software project or product inquiry.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-20 lg:bottom-6 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xl hover:bg-emerald-400 hover:scale-105 active:scale-95 transition-all duration-300 group"
            title="Chat with us on WhatsApp"
            aria-label="Chat on WhatsApp"
        >
            <MessageCircle className="h-6 w-6 fill-white text-emerald-500" />
        </a>
    );
}
