import React, { useState, useEffect } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Logo } from '@/components/shared/Logo';
import { ThemeToggle } from './ThemeToggle';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/hooks/useTranslation';
import { cn } from '@/lib/utils';
import { isPathActive } from '@/lib/url';
import { PageProps } from '@/types';
import {
    Menu,
    X,
    ChevronDown,
    Code2,
    Smartphone,
    Layers,
    BrainCircuit,
    Compass,
    Network,
    ArrowRight,
    Bot,
} from 'lucide-react';

const serviceIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    Code2,
    Smartphone,
    Layers,
    BrainCircuit,
    Compass,
    Network,
};

export function Navbar() {
    const { url, props } = usePage<PageProps>();
    const { t } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [servicesMenuOpen, setServicesMenuOpen] = useState(false);

    const hasPortfolio = props.navigation?.hasPortfolio ?? false;
    const navServices = props.navigation?.services ?? [];
    const aiEnabled = props.company?.ai_enabled !== false;

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 16);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const openAiChat = () => {
        setIsOpen(false);
        window.dispatchEvent(new CustomEvent('sheba:open-ai-chat'));
    };

    const navLinkClass = (path: string, exact = false) =>
        cn(
            'px-3.5 py-2 text-sm font-medium rounded-xl transition-all duration-200',
            isPathActive(url, path, exact)
                ? 'bg-brand-500/12 border border-brand-500/25 text-brand-700 dark:text-brand-300 font-semibold shadow-2xs'
                : 'border border-transparent text-slate-700 hover:text-brand-700 hover:bg-brand-500/[0.06] dark:text-slate-200 dark:hover:text-brand-300 dark:hover:bg-brand-500/10'
        );

    return (
        <header
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-xl border-b',
                scrolled ? 'sheba-header-gradient-scrolled shadow-sm' : 'sheba-header-gradient'
            )}
            style={{
                borderColor: 'var(--header-border)',
            }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Left: Brand Logo */}
                    <Logo />

                    {/* Center: Clean Corporate Navigation */}
                    <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main navigation">
                        <Link href="/" className={navLinkClass('/', true)}>
                            {t('nav.home')}
                        </Link>

                        <Link href="/about" className={navLinkClass('/about')}>
                            {t('nav.about')}
                        </Link>

                        <Link href="/team" className={navLinkClass('/team')}>
                            {t('nav.team')}
                        </Link>

                        {/* Services Dropdown */}
                        <div
                            className="relative"
                            onMouseEnter={() => setServicesMenuOpen(true)}
                            onMouseLeave={() => setServicesMenuOpen(false)}
                        >
                            <Link
                                href="/services"
                                className={cn(navLinkClass('/services'), 'inline-flex items-center gap-1')}
                            >
                                <span>{t('nav.services')}</span>
                                <ChevronDown className={cn('h-3.5 w-3.5 transition-transform duration-200', servicesMenuOpen && 'rotate-180')} />
                            </Link>

                            {servicesMenuOpen && navServices.length > 0 && (
                                <div className="absolute top-full -left-12 w-[560px] pt-2">
                                    <div
                                        className="rounded-2xl border p-5 shadow-xl backdrop-blur-2xl grid grid-cols-2 gap-3 sheba-header-gradient-scrolled"
                                        style={{
                                            borderColor: 'var(--header-border)',
                                        }}
                                    >
                                        {navServices.map((item) => {
                                            const Icon = serviceIcons[item.icon] || Code2;
                                            return (
                                                <Link
                                                    key={item.slug}
                                                    href={`/services/${item.slug}`}
                                                    className="group flex items-start gap-3 p-3 rounded-xl hover:bg-white/80 dark:hover:bg-slate-800/75 border border-transparent hover:border-brand-500/20 transition-all"
                                                >
                                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400 group-hover:bg-brand-500 group-hover:text-[var(--brand-foreground,#ffffff)] transition-colors">
                                                        <Icon className="h-4 w-4" />
                                                    </div>
                                                    <div className="min-w-0">
                                                        <span className="text-xs font-semibold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors block truncate">
                                                            {item.name}
                                                        </span>
                                                        <p className="text-[11px] text-slate-600 dark:text-slate-400 line-clamp-1 mt-0.5">
                                                            {item.tagline}
                                                        </p>
                                                    </div>
                                                </Link>
                                            );
                                        })}
                                        <div className="col-span-2 mt-1 pt-3 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs">
                                            <span className="text-slate-600 dark:text-slate-400">
                                                End-to-end engineering for modern organizations
                                            </span>
                                            <Link
                                                href="/services"
                                                className="text-brand-600 dark:text-brand-400 font-semibold inline-flex items-center gap-1 hover:underline"
                                            >
                                                View all services <ArrowRight className="h-3 w-3" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        <Link href="/products" className={navLinkClass('/products')}>
                            {t('nav.products')}
                        </Link>

                        {hasPortfolio && (
                            <Link href="/portfolio" className={navLinkClass('/portfolio')}>
                                {t('nav.portfolio')}
                            </Link>
                        )}

                        <Link href="/contact" className={navLinkClass('/contact')}>
                            {t('nav.contact')}
                        </Link>
                    </nav>

                    {/* Right: Controls + Chat with Sheba AI CTA */}
                    <div className="hidden lg:flex items-center gap-2.5">
                        <LanguageSwitcher />
                        <ThemeToggle />

                        {aiEnabled && (
                            <Button
                                type="button"
                                variant="brandGradient"
                                size="sm"
                                onClick={openAiChat}
                                className="inline-flex items-center gap-1.5 ml-1 rounded-xl px-3.5"
                            >
                                <Bot className="h-3.5 w-3.5" />
                                <span>{t('nav.chatAi')}</span>
                            </Button>
                        )}
                    </div>

                    {/* Mobile Controls */}
                    <div className="flex lg:hidden items-center gap-2">
                        <ThemeToggle />
                        <button
                            type="button"
                            onClick={() => setIsOpen(!isOpen)}
                            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white/80 text-slate-700 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 cursor-pointer"
                            aria-label="Toggle navigation menu"
                        >
                            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Drawer Menu */}
            {isOpen && (
                <div
                    className="lg:hidden fixed inset-x-0 top-16 md:top-20 bottom-0 backdrop-blur-2xl z-40 overflow-y-auto px-6 py-6 border-t flex flex-col justify-between sheba-header-gradient-scrolled"
                    style={{
                        borderColor: 'var(--header-border)',
                    }}
                >
                    <div className="space-y-4">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-200/70 dark:border-slate-800">
                            <LanguageSwitcher />
                            <ThemeToggle />
                        </div>

                        <div className="flex flex-col space-y-1">
                            <Link
                                href="/"
                                onClick={() => setIsOpen(false)}
                                className="px-3 py-3 text-base font-semibold rounded-lg text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/60"
                            >
                                {t('nav.home')}
                            </Link>
                            <Link
                                href="/about"
                                onClick={() => setIsOpen(false)}
                                className="px-3 py-3 text-base font-semibold rounded-lg text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/60"
                            >
                                {t('nav.about')}
                            </Link>
                            <Link
                                href="/team"
                                onClick={() => setIsOpen(false)}
                                className="px-3 py-3 text-base font-semibold rounded-lg text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/60"
                            >
                                {t('nav.team')}
                            </Link>
                            <Link
                                href="/services"
                                onClick={() => setIsOpen(false)}
                                className="px-3 py-3 text-base font-semibold rounded-lg text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/60"
                            >
                                {t('nav.services')}
                            </Link>
                            <Link
                                href="/products"
                                onClick={() => setIsOpen(false)}
                                className="px-3 py-3 text-base font-semibold rounded-lg text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/60"
                            >
                                {t('nav.products')}
                            </Link>
                            {hasPortfolio && (
                                <Link
                                    href="/portfolio"
                                    onClick={() => setIsOpen(false)}
                                    className="px-3 py-3 text-base font-semibold rounded-lg text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/60"
                                >
                                    {t('nav.portfolio')}
                                </Link>
                            )}
                            <Link
                                href="/contact"
                                onClick={() => setIsOpen(false)}
                                className="px-3 py-3 text-base font-semibold rounded-lg text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/60"
                            >
                                {t('nav.contact')}
                            </Link>
                        </div>
                    </div>

                    <div className="pt-6 space-y-3 pb-8">
                        {aiEnabled && (
                            <Button
                                type="button"
                                variant="brand"
                                size="lg"
                                onClick={openAiChat}
                                className="w-full"
                            >
                                <Bot className="h-4 w-4" />
                                <span>{t('nav.chatAi')}</span>
                            </Button>
                        )}
                        <Button asChild variant="outline" size="lg" className="w-full">
                            <Link href="/contact" onClick={() => setIsOpen(false)}>
                                Start a Project <ArrowRight className="h-4 w-4 ml-1" />
                            </Link>
                        </Button>
                    </div>
                </div>
            )}
        </header>
    );
}
