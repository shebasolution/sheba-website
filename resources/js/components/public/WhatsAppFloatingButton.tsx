import React from 'react';
import { MessageCircle } from 'lucide-react';

export function WhatsAppFloatingButton() {
    return (
        <a
            href="https://wa.me/251911000000?text=Hello%20Sheba%20Solutions,%20I'd%20like%20to%20inquire%20about%20your%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-20 lg:bottom-6 right-5 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xl hover:bg-emerald-400 hover:scale-110 active:scale-95 transition-all duration-300 group"
            title="Chat with us on WhatsApp"
            aria-label="Chat on WhatsApp"
        >
            <MessageCircle className="h-6 w-6 fill-white text-emerald-500" />
            <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-semibold group-hover:max-w-xs transition-all duration-300 group-hover:pr-3 group-hover:pl-1">
                Chat With Us
            </span>
        </a>
    );
}
