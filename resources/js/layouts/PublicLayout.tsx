import React, { ReactNode } from 'react';
import { Navbar } from '@/components/public/Navbar';
import { Footer } from '@/components/public/Footer';
import { MobileStickyBar } from '@/components/public/MobileStickyBar';
import { WhatsAppFloatingButton } from '@/components/public/WhatsAppFloatingButton';
import { AiChatWidget } from '@/components/public/AiChatWidget';
import { CommandPalette } from '@/components/public/CommandPalette';
import { CookieConsent } from '@/components/public/CookieConsent';

interface PublicLayoutProps {
    children: ReactNode;
}

export function PublicLayout({ children }: PublicLayoutProps) {
    return (
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#050811] dark:text-slate-100 transition-colors duration-200">
            {/* Top Navigation */}
            <Navbar />

            {/* Page Main Content */}
            <main className="flex-1 pt-16 md:pt-20">
                {children}
            </main>

            {/* Site Footer */}
            <Footer />

            {/* Mobile Thumb Sticky Bar */}
            <MobileStickyBar />

            {/* WhatsApp Floating Contact */}
            <WhatsAppFloatingButton />

            {/* AI Assistant Chat Widget */}
            <AiChatWidget />

            {/* Cmd+K Quick Command Palette */}
            <CommandPalette />

            {/* Privacy / Cookie Consent Banner */}
            <CookieConsent />
        </div>
    );
}

export default PublicLayout;

