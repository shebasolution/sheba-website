import React, { ReactNode, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Logo } from '@/components/shared/Logo';
import { ThemeToggle } from '@/components/public/ThemeToggle';
import { PageProps } from '@/types';
import { cn } from '@/lib/utils';
import { isPathActive } from '@/lib/url';
import {
    LayoutDashboard,
    Inbox,
    Layers,
    FolderKanban,
    FileText,
    Settings,
    Users,
    Activity,
    Shield,
    LogOut,
    Menu,
    X,
    ChevronRight,
    MessageSquareQuote,
    HelpCircle,
    UserCheck,
    Image,
    Bell,
    Globe,
    Box,
    Bot,
    Megaphone,
} from 'lucide-react';

interface AdminLayoutProps {
    children: ReactNode;
    title?: string;
    subtitle?: string;
    action?: ReactNode;
}

export function AdminLayout({ children, title, subtitle, action }: AdminLayoutProps) {
    const { props, url } = usePage<PageProps>();
    const { auth, flash } = props;
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const navigation = [
        { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
        { name: 'Leads & CRM', href: '/admin/leads', icon: Inbox, badge: 'New' },
        { name: 'Sheba AI Center', href: '/admin/ai-assistant', icon: Bot },
        { name: 'Products CMS', href: '/admin/products', icon: Box },
        { name: 'Services CMS', href: '/admin/services', icon: Layers },
        { name: 'Portfolio CMS', href: '/admin/portfolio', icon: FolderKanban },
        { name: 'Announcements', href: '/admin/announcements', icon: Megaphone },
        { name: 'Blog & Articles', href: '/admin/blog', icon: FileText },
        { name: 'Pages & Menus', href: '/admin/pages', icon: Globe },
        { name: 'Testimonials', href: '/admin/testimonials', icon: MessageSquareQuote },
        { name: 'Clients & Logos', href: '/admin/clients', icon: UserCheck },
        { name: 'Media Library', href: '/admin/media', icon: Image },
        { name: 'FAQs', href: '/admin/faqs', icon: HelpCircle },
        { name: 'Team Members', href: '/admin/team', icon: Users },
        { name: 'Subscribers', href: '/admin/subscribers', icon: Bell },
        { name: 'Users & Roles', href: '/admin/users', icon: Users },
        { name: 'Activity Log', href: '/admin/activity-log', icon: Activity },
        { name: 'Security & 2FA', href: '/admin/security', icon: Shield },
        { name: 'System Settings', href: '/admin/settings', icon: Settings },
    ];

    const mobileBottomTabs = [
        { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
        { name: 'Leads', href: '/admin/leads', icon: Inbox },
        { name: 'CMS', href: '/admin/services', icon: Layers },
        { name: 'Settings', href: '/admin/settings', icon: Settings },
    ];

    return (
        <div className="min-h-screen sheba-light-gradient text-slate-900 dark:text-slate-100 flex flex-col md:flex-row pb-16 md:pb-0">
            {/* Desktop Sidebar */}
            <aside className="hidden md:flex flex-col w-64 border-r border-brand-500/15 dark:border-slate-800 sheba-header-gradient backdrop-blur-xl shrink-0 sticky top-0 h-screen overflow-y-auto">
                <div className="p-5 border-b border-brand-500/15 dark:border-slate-800 flex items-center justify-between">
                    <Logo />
                </div>

                <div className="px-4 py-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Administration
                    </span>
                </div>

                <nav className="flex-1 px-3 space-y-1">
                    {navigation.map((item) => {
                        const Icon = item.icon;
                        const isActive = isPathActive(url, item.href);
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    'flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-all',
                                    isActive
                                        ? 'bg-brand-500/12 border border-brand-500/25 text-brand-700 dark:text-brand-300 font-semibold shadow-2xs'
                                        : 'border border-transparent text-slate-700 dark:text-slate-200 hover:bg-brand-500/[0.06] dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                                )}
                            >
                                <div className="flex items-center gap-3">
                                    <Icon className={cn('h-4 w-4', isActive ? 'text-brand-600 dark:text-brand-400' : 'text-slate-500 dark:text-slate-400')} />
                                    <span>{item.name}</span>
                                </div>
                                {item.badge && (
                                    <span className="bg-brand-500 text-[var(--brand-foreground,#ffffff)] text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                                        {item.badge}
                                    </span>
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* User info & quick logout */}
                <div className="p-4 border-t border-brand-500/15 dark:border-slate-800">
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2.5">
                            <div className="h-8 w-8 rounded-full bg-brand-500/15 border border-brand-500/25 text-brand-700 dark:text-brand-300 flex items-center justify-center font-bold text-xs uppercase">
                                {auth?.user?.name ? auth.user.name.slice(0, 2) : 'AD'}
                            </div>
                            <div className="overflow-hidden">
                                <p className="text-xs font-semibold truncate text-slate-900 dark:text-white">
                                    {auth?.user?.name ?? 'Admin User'}
                                </p>
                                <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                                    {auth?.user?.role ?? 'Super Admin'}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                        <ThemeToggle />
                        <Link
                            href="/admin/logout"
                            method="post"
                            as="button"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-red-500 dark:hover:text-red-400 cursor-pointer"
                            title="Sign out"
                        >
                            <LogOut className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </aside>

            {/* Main Area */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Mobile Top Header */}
                <header className="md:hidden flex items-center justify-between p-4 sheba-header-gradient backdrop-blur-xl border-b border-brand-500/15 dark:border-slate-800 sticky top-0 z-30">
                    <Logo isCompact />
                    <div className="flex items-center gap-2">
                        <ThemeToggle />
                        <button
                            type="button"
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                        >
                            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>
                </header>

                {/* Mobile Drawer (When Expanded) */}
                {sidebarOpen && (
                    <div className="md:hidden fixed inset-0 top-16 sheba-header-gradient-scrolled backdrop-blur-xl z-40 p-4 overflow-y-auto">
                        <nav className="space-y-1">
                            {navigation.map((item) => {
                                const Icon = item.icon;
                                const isActive = isPathActive(url, item.href);
                                return (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        onClick={() => setSidebarOpen(false)}
                                        className={cn(
                                            'flex items-center justify-between p-3 rounded-xl text-sm font-medium',
                                            isActive
                                                ? 'bg-brand-500/12 border border-brand-500/25 text-brand-700 dark:text-brand-300 font-bold'
                                                : 'text-slate-700 dark:text-slate-300'
                                        )}
                                    >
                                        <div className="flex items-center gap-3">
                                            <Icon className="h-5 w-5" />
                                            <span>{item.name}</span>
                                        </div>
                                        <ChevronRight className="h-4 w-4 text-slate-400" />
                                    </Link>
                                );
                            })}
                        </nav>
                        <div className="mt-8 pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                            <div className="flex items-center justify-between px-1">
                                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Theme</span>
                                <ThemeToggle />
                            </div>
                            <Link
                                href="/admin/logout"
                                method="post"
                                as="button"
                                className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-red-500/10 text-red-600 font-semibold"
                            >
                                <LogOut className="h-4 w-4" /> Sign Out
                            </Link>
                        </div>
                    </div>
                )}

                {/* Page Content Header */}
                {(title || action) && (
                    <div className="px-4 md:px-8 pt-6 pb-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                            {title && (
                                <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                                    {title}
                                </h1>
                            )}
                            {subtitle && (
                                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                                    {subtitle}
                                </p>
                            )}
                        </div>
                        {action && <div className="flex items-center gap-2">{action}</div>}
                    </div>
                )}

                {/* Flash Messages */}
                {flash?.success && (
                    <div className="mx-4 md:mx-8 mt-4 p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-sm font-medium">
                        {flash.success}
                    </div>
                )}
                {flash?.error && (
                    <div className="mx-4 md:mx-8 mt-4 p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-700 dark:text-red-300 text-sm font-medium">
                        {flash.error}
                    </div>
                )}

                {/* Content Container */}
                <main className="flex-1 p-4 md:p-8">
                    {children}
                </main>
            </div>

            {/* Mobile Bottom Navigation (Always Visible on <768px for thumb navigation) */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-[#0b0f1d]/95 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 grid grid-cols-4 py-2 px-1">
                {mobileBottomTabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = isPathActive(url, tab.href);
                    return (
                        <Link
                            key={tab.name}
                            href={tab.href}
                            className={cn(
                                'flex flex-col items-center justify-center py-1 rounded-lg transition-colors min-h-[44px]',
                                isActive ? 'text-amber-500 font-bold' : 'text-slate-600 dark:text-slate-300'
                            )}
                        >
                            <Icon className="h-5 w-5" />
                            <span className="text-[10px] mt-0.5">{tab.name}</span>
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
}

export default AdminLayout;
