import React, { useRef, useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useTheme, type Theme } from '@/hooks/useTheme';
import { toUrl } from '@/lib/url';
import {
    Save,
    Settings,
    Bot,
    Shield,
    Globe,
    Palette,
    Sun,
    Moon,
    Monitor,
    Sparkles,
    Check,
    UploadCloud,
    Image as ImageIcon,
    Bookmark,
    Trash2,
} from 'lucide-react';

interface SettingsProps {
    settings?: Record<string, string>;
}

interface SettingsFormData {
    company_name: string;
    company_tagline: string;
    contact_email: string;
    contact_phone: string;
    contact_whatsapp: string;
    office_address: string;
    social_linkedin: string;
    social_twitter: string;
    social_facebook: string;
    social_telegram: string;
    social_github: string;
    seo_meta_title: string;
    seo_meta_description: string;
    ai_system_prompt: string;
    primary_brand_color: string;
    primary_button_text_color: string;
    default_theme: Theme;
    site_logo: File | null;
    site_favicon: File | null;
    remove_logo: boolean;
    remove_favicon: boolean;
    hero_typewriter_effect: boolean;
}

const BRAND_PRESETS = [
    { name: 'Sheba Deep Teal', hex: '#107f77', desc: 'Primary Enterprise Deep Teal Theme' },
    { name: 'Sheba Royal Gold', hex: '#f59e0b', desc: 'Royal Ethiopian Gold' },
    { name: 'Cyberpunk Cyan', hex: '#06b6d4', desc: 'Modern High-Tech AI & Cloud' },
    { name: 'Emerald Systems', hex: '#10b981', desc: 'Resilient FinTech & Health' },
    { name: 'Imperial Sapphire', hex: '#3b82f6', desc: 'Enterprise Corporate Blue' },
    { name: 'Amethyst Sovereign', hex: '#8b5cf6', desc: 'Deep Futuristic Innovation' },
    { name: 'Crimson Velocity', hex: '#f43f5e', desc: 'Dynamic High-Energy Brand' },
];

export default function Index({ settings = {} }: SettingsProps) {
    const s = settings ?? {};
    const { setBrandColor, brandTextColor, setBrandTextColor, theme, setTheme } = useTheme();

    const [logoPreview, setLogoPreview] = useState<string | null>(s.site_logo ? toUrl(s.site_logo) : null);
    const [faviconPreview, setFaviconPreview] = useState<string | null>(s.site_favicon ? toUrl(s.site_favicon) : null);

    const logoInputRef = useRef<HTMLInputElement | null>(null);
    const faviconInputRef = useRef<HTMLInputElement | null>(null);

    const { data, setData, post, processing, errors } = useForm<SettingsFormData>({
        company_name: s.company_name || 'Sheba Solutions',
        company_tagline: s.company_tagline || 'Intelligent software for growing businesses.',
        contact_email: s.contact_email || 'contact@shebasolution.com',
        contact_phone: s.contact_phone || '+251 911 000 000',
        contact_whatsapp: s.contact_whatsapp || '+251 911 000 000',
        office_address: s.office_address || 'Bole Sub-City, Addis Ababa, Ethiopia',
        social_linkedin: s.social_linkedin || '',
        social_twitter: s.social_twitter || '',
        social_facebook: s.social_facebook || '',
        social_telegram: s.social_telegram || '',
        social_github: s.social_github || '',
        seo_meta_title: s.seo_meta_title || 'Sheba Solutions | Software Development, ERP & Digital Transformation',
        seo_meta_description:
            s.seo_meta_description ||
            'Sheba Solutions builds custom software platforms, ERP and Odoo implementations, and practical AI solutions.',
        ai_system_prompt:
            s.ai_system_prompt ||
            'You are Sheba AI, the virtual business representative for Sheba Solutions.',
        primary_brand_color: s.primary_brand_color || '#107f77',
        primary_button_text_color: s.primary_button_text_color || '#ffffff',
        default_theme: (s.default_theme as Theme) || 'system',
        hero_typewriter_effect:
            s.hero_typewriter_effect === undefined
                ? true
                : String(s.hero_typewriter_effect) === '1' || String(s.hero_typewriter_effect) === 'true',
        site_logo: null,
        site_favicon: null,
        remove_logo: false,
        remove_favicon: false,
    });

    const handleSelectColor = (hex: string) => {
        setData('primary_brand_color', hex);
        setBrandColor(hex);
    };

    const handleSelectTextColor = (hex: string) => {
        setData('primary_button_text_color', hex);
        setBrandTextColor(hex);
    };

    const handleSelectTheme = (newTheme: Theme) => {
        setData('default_theme', newTheme);
        setTheme(newTheme);
    };

    const handleLogoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        if (file) {
            setData('site_logo', file);
            setData('remove_logo', false);
            setLogoPreview(URL.createObjectURL(file));
        }
    };

    const handleFaviconFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        if (file) {
            setData('site_favicon', file);
            setData('remove_favicon', false);
            setFaviconPreview(URL.createObjectURL(file));
        }
    };

    const handleRemoveLogo = () => {
        setData('site_logo', null);
        setData('remove_logo', true);
        setLogoPreview(null);
        if (logoInputRef.current) {
            logoInputRef.current.value = '';
        }
    };

    const handleRemoveFavicon = () => {
        setData('site_favicon', null);
        setData('remove_favicon', true);
        setFaviconPreview(null);
        if (faviconInputRef.current) {
            faviconInputRef.current.value = '';
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/settings', {
            forceFormData: true,
        });
    };

    return (
        <AdminLayout
            title="System Configuration & Branding"
            subtitle="Manage global brand colors, light/dark themes, website logo & favicon, contact channels, and AI persona."
        >
            <Head title="System Settings & Branding - Sheba Admin" />

            <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl">
                {/* 1. Global Brand Colors & Visual Theme */}
                <Card className="p-6 space-y-6 border-brand-500/20">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                        <div className="flex items-center gap-2">
                            <Palette className="w-5 h-5 text-brand-500" />
                            <h3 className="font-bold text-base text-slate-900 dark:text-white">
                                Global Brand Colors & Theme Modes
                            </h3>
                        </div>
                        <Badge variant="outline" className="text-[10px] font-mono border-brand-500/30 text-brand-500">
                            Live Theme Engine
                        </Badge>
                    </div>

                    {/* Color Presets */}
                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-3">
                            Primary Accent Brand Color
                        </label>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {BRAND_PRESETS.map((preset) => {
                                const isSelected = data.primary_brand_color.toLowerCase() === preset.hex.toLowerCase();
                                return (
                                    <button
                                        key={preset.hex}
                                        type="button"
                                        onClick={() => handleSelectColor(preset.hex)}
                                        className={`p-3 rounded-xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
                                            isSelected
                                                ? 'border-slate-900 dark:border-white ring-2 ring-brand-500 bg-brand-500/5'
                                                : 'border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 bg-white dark:bg-slate-900/60'
                                        }`}
                                    >
                                        <div
                                            className="w-7 h-7 rounded-full flex items-center justify-center text-white font-bold shadow-xs shrink-0"
                                            style={{ backgroundColor: preset.hex }}
                                        >
                                            {isSelected && <Check className="w-4 h-4 text-white drop-shadow-md" />}
                                        </div>
                                        <div className="overflow-hidden">
                                            <div className="font-bold text-xs truncate text-slate-900 dark:text-white">
                                                {preset.name}
                                            </div>
                                            <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                                                {preset.hex}
                                            </div>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Custom HEX Pickers */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                Custom Primary Brand HEX
                            </label>
                            <div className="flex items-center gap-3">
                                <input
                                    type="color"
                                    value={data.primary_brand_color.startsWith('#') ? data.primary_brand_color : `#${data.primary_brand_color}`}
                                    onChange={(e) => handleSelectColor(e.target.value)}
                                    className="w-10 h-10 rounded-lg cursor-pointer border border-slate-300 dark:border-slate-700 bg-transparent p-0.5"
                                />
                                <Input
                                    value={data.primary_brand_color}
                                    onChange={(e) => handleSelectColor(e.target.value)}
                                    placeholder="#107f77"
                                    className="font-mono uppercase text-sm"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                Primary Button Text Color
                            </label>
                            <div className="flex items-center gap-3">
                                <input
                                    type="color"
                                    value={data.primary_button_text_color.startsWith('#') ? data.primary_button_text_color : `#${data.primary_button_text_color}`}
                                    onChange={(e) => handleSelectTextColor(e.target.value)}
                                    className="w-10 h-10 rounded-lg cursor-pointer border border-slate-300 dark:border-slate-700 bg-transparent p-0.5"
                                />
                                <Input
                                    value={data.primary_button_text_color}
                                    onChange={(e) => handleSelectTextColor(e.target.value)}
                                    placeholder="#ffffff"
                                    className="font-mono uppercase text-sm"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Light / Dark Mode selector */}
                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-3">
                            Default Site Appearance Mode
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <button
                                type="button"
                                onClick={() => handleSelectTheme('system')}
                                className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition cursor-pointer ${
                                    data.default_theme === 'system'
                                        ? 'border-brand-500 ring-2 ring-brand-500/20 bg-brand-500/10'
                                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60'
                                }`}
                            >
                                <Monitor className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                                <div>
                                    <div className="font-bold text-xs text-slate-900 dark:text-white">System Auto</div>
                                    <div className="text-[10px] text-slate-500 dark:text-slate-400">Matches visitor OS</div>
                                </div>
                            </button>

                            <button
                                type="button"
                                onClick={() => handleSelectTheme('dark')}
                                className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition cursor-pointer ${
                                    data.default_theme === 'dark'
                                        ? 'border-brand-500 ring-2 ring-brand-500/20 bg-brand-500/10'
                                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60'
                                }`}
                            >
                                <Moon className="w-5 h-5 text-indigo-400" />
                                <div>
                                    <div className="font-bold text-xs text-slate-900 dark:text-white">Dark Mode</div>
                                    <div className="text-[10px] text-slate-500 dark:text-slate-400">Obsidian luxury</div>
                                </div>
                            </button>

                            <button
                                type="button"
                                onClick={() => handleSelectTheme('light')}
                                className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition cursor-pointer ${
                                    data.default_theme === 'light'
                                        ? 'border-brand-500 ring-2 ring-brand-500/20 bg-brand-500/10'
                                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60'
                                }`}
                            >
                                <Sun className="w-5 h-5 text-amber-500" />
                                <div>
                                    <div className="font-bold text-xs text-slate-900 dark:text-white">Light Mode</div>
                                    <div className="text-[10px] text-slate-500 dark:text-slate-400">Clean & crisp</div>
                                </div>
                            </button>
                        </div>
                    </div>

                    {/* Hero Title Typography & Effect Checkbox */}
                    <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 space-y-3">
                        <div className="flex items-start gap-3">
                            <input
                                type="checkbox"
                                id="hero_typewriter_effect"
                                checked={data.hero_typewriter_effect}
                                onChange={(e) => setData('hero_typewriter_effect', e.target.checked)}
                                className="mt-1 h-4 w-4 rounded border-slate-300 dark:border-slate-700 text-brand-600 focus:ring-brand-500 cursor-pointer"
                            />
                            <div className="space-y-1">
                                <label
                                    htmlFor="hero_typewriter_effect"
                                    className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 cursor-pointer flex items-center gap-2"
                                >
                                    <span>Hero Heading Title: Typewriter Effect</span>
                                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400">
                                        {data.hero_typewriter_effect ? 'Typewriter Active' : 'Normal Active'}
                                    </span>
                                </label>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                                    Check to apply the <strong>Typewriter Effect</strong> (titles like &ldquo;Autonomous Agentic AI&rdquo; and &ldquo;Custom Software Systems&rdquo; type out letter-by-letter with a blinking cursor in your selected primary color without gradient). Uncheck to use <strong>Normal Effect</strong> (displays solid, crisp title without typing animation or gradient).
                                </p>
                            </div>
                        </div>

                        {/* Interactive mini preview */}
                        <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="text-[10px] uppercase font-bold text-slate-400">Heading Effect Preview:</span>
                            <span className="font-semibold px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200">
                                We Engineer{' '}
                                <span style={{ color: data.primary_brand_color }} className="font-bold">
                                    {data.hero_typewriter_effect ? 'Autonomous Agentic AI|' : 'Autonomous Agentic AI'}
                                </span>{' '}
                                for Growing Enterprises.
                            </span>
                        </div>
                    </div>

                    {/* Live Preview Card */}
                    <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-3">
                        <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 tracking-wider">
                            Live UI Preview With Selected Brand Color
                        </span>
                        <div className="flex flex-wrap items-center gap-3">
                            <button
                                type="button"
                                className="px-4 py-2 rounded-lg font-semibold text-xs shadow-md transition"
                                style={{
                                    backgroundColor: data.primary_brand_color,
                                    color: data.primary_button_text_color,
                                }}
                            >
                                Primary Action Button
                            </button>

                            <button
                                type="button"
                                className="px-4 py-2 rounded-lg font-semibold text-xs border transition"
                                style={{
                                    borderColor: data.primary_brand_color,
                                    color: data.primary_brand_color,
                                }}
                            >
                                Outlined Button
                            </button>

                            <span
                                className="px-2.5 py-1 rounded-full text-[11px] font-bold"
                                style={{
                                    backgroundColor: `${data.primary_brand_color}25`,
                                    color: data.primary_brand_color,
                                }}
                            >
                                Interactive Badge
                            </span>

                            <span
                                className="text-xs font-bold font-mono"
                                style={{ color: data.primary_brand_color }}
                            >
                                Brand Accent Text
                            </span>
                        </div>
                    </div>
                </Card>

                {/* 2. Website Logo & Favicon Assets */}
                <Card className="p-6 space-y-6">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                        <div className="flex items-center gap-2">
                            <ImageIcon className="w-5 h-5 text-brand-500" />
                            <h3 className="font-bold text-base text-slate-900 dark:text-white">
                                Website Logo & Favicon
                            </h3>
                        </div>
                        <Badge variant="outline" className="text-[10px] border-slate-300 dark:border-slate-700">
                            Header & Footer Branding
                        </Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* A. Website Logo */}
                        <div className="space-y-3">
                            <div>
                                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                                    Website Brand Logo
                                </h4>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                                    When uploaded, this logo immediately replaces the site name text across the fixed header navigation, mobile menu, and footer.
                                </p>
                            </div>

                            <div className="flex items-center gap-4">
                                {/* Preview Box with transparency background */}
                                <div
                                    className="w-36 h-20 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 p-2 flex items-center justify-center shrink-0 relative overflow-hidden bg-slate-50 dark:bg-slate-900"
                                    style={{
                                        backgroundImage:
                                            'radial-gradient(rgba(148, 163, 184, 0.25) 1px, transparent 1px)',
                                        backgroundSize: '8px 8px',
                                    }}
                                >
                                    {logoPreview ? (
                                        <img
                                            src={logoPreview}
                                            alt="Site logo preview"
                                            onError={() => setLogoPreview(null)}
                                            className="max-h-full max-w-full object-contain filter dark:brightness-110"
                                        />
                                    ) : (
                                        <div className="text-center text-slate-400 flex flex-col items-center">
                                            <ImageIcon className="w-6 h-6 stroke-1 mb-1" />
                                            <span className="text-[9px] uppercase font-semibold">Using Default Icon</span>
                                        </div>
                                    )}
                                </div>

                                <div className="space-y-2 flex-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <label className="cursor-pointer">
                                            <input
                                                ref={logoInputRef}
                                                type="file"
                                                accept="image/png,image/svg+xml,image/webp,image/jpeg,image/jpg"
                                                onChange={handleLogoFileChange}
                                                className="hidden"
                                            />
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 transition shadow-xs">
                                                <UploadCloud className="w-4 h-4 text-brand-500" />
                                                {logoPreview ? 'Replace Logo' : 'Upload Logo'}
                                            </span>
                                        </label>

                                        {logoPreview && (
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                className="text-xs text-red-500 hover:text-red-600 h-8"
                                                onClick={handleRemoveLogo}
                                            >
                                                <Trash2 className="w-3.5 h-3.5 mr-1" />
                                                Remove
                                            </Button>
                                        )}
                                    </div>
                                    <p className="text-[10px] text-slate-500 dark:text-slate-400">
                                        Recommended: Transparent PNG or SVG (max 5MB).
                                    </p>
                                    {errors.site_logo && (
                                        <p className="text-xs text-red-500 font-medium">{errors.site_logo}</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* B. Website Favicon */}
                        <div className="space-y-3">
                            <div>
                                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                                    Browser Tab Favicon
                                </h4>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                                    The icon that appears in the browser tab bar, bookmarks, and mobile home screen shortcuts.
                                </p>
                            </div>

                            <div className="flex items-center gap-4">
                                {/* Browser Tab Preview Mockup */}
                                <div className="w-36 h-20 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 p-2 flex flex-col justify-center shrink-0 shadow-xs">
                                    <div className="bg-white dark:bg-slate-800 rounded-lg px-2 py-1.5 border border-slate-200 dark:border-slate-700 flex items-center gap-2 shadow-xs">
                                        {faviconPreview ? (
                                            <img
                                                src={faviconPreview}
                                                alt="Favicon preview"
                                                onError={() => setFaviconPreview(null)}
                                                className="w-4 h-4 object-contain shrink-0"
                                            />
                                        ) : (
                                            <Bookmark className="w-4 h-4 text-brand-500 shrink-0" />
                                        )}
                                        <span className="text-[10px] font-medium text-slate-700 dark:text-slate-300 truncate">
                                            {data.company_name}
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-2 flex-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <label className="cursor-pointer">
                                            <input
                                                ref={faviconInputRef}
                                                type="file"
                                                accept="image/x-icon,image/png,image/svg+xml,image/webp,.ico"
                                                onChange={handleFaviconFileChange}
                                                className="hidden"
                                            />
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 transition shadow-xs">
                                                <UploadCloud className="w-4 h-4 text-brand-500" />
                                                {faviconPreview ? 'Replace Favicon' : 'Upload Favicon'}
                                            </span>
                                        </label>

                                        {faviconPreview && (
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                className="text-xs text-red-500 hover:text-red-600 h-8"
                                                onClick={handleRemoveFavicon}
                                            >
                                                <Trash2 className="w-3.5 h-3.5 mr-1" />
                                                Remove
                                            </Button>
                                        )}
                                    </div>
                                    <p className="text-[10px] text-slate-500 dark:text-slate-400">
                                        Accepts .ico, .png, or .svg (32x32 or 64x64, max 2MB).
                                    </p>
                                    {errors.site_favicon && (
                                        <p className="text-xs text-red-500 font-medium">{errors.site_favicon}</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* 3. Corporate Identity & Communication */}
                <Card className="p-6 space-y-4">
                    <div className="flex items-center gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                        <Globe className="w-5 h-5 text-brand-500" />
                        <h3 className="font-bold text-base text-slate-900 dark:text-white">
                            Corporate Identity & Communication
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                Company Brand Name
                            </label>
                            <Input
                                value={data.company_name}
                                onChange={(e) => setData('company_name', e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                Primary Email
                            </label>
                            <Input
                                value={data.contact_email}
                                onChange={(e) => setData('contact_email', e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                Phone Number
                            </label>
                            <Input
                                value={data.contact_phone}
                                onChange={(e) => setData('contact_phone', e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                WhatsApp Contact
                            </label>
                            <Input
                                value={data.contact_whatsapp}
                                onChange={(e) => setData('contact_whatsapp', e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                            Company Tagline
                        </label>
                        <Input
                            value={data.company_tagline}
                            onChange={(e) => setData('company_tagline', e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                            Physical Office Address
                        </label>
                        <Input
                            value={data.office_address}
                            onChange={(e) => setData('office_address', e.target.value)}
                        />
                    </div>

                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                            Social Media Links
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">LinkedIn URL</label>
                                <Input
                                    type="url"
                                    placeholder="https://linkedin.com/company/sheba-solutions"
                                    value={data.social_linkedin}
                                    onChange={(e) => setData('social_linkedin', e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">X / Twitter URL</label>
                                <Input
                                    type="url"
                                    placeholder="https://x.com/shebasolutions"
                                    value={data.social_twitter}
                                    onChange={(e) => setData('social_twitter', e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">Facebook URL</label>
                                <Input
                                    type="url"
                                    placeholder="https://facebook.com/shebasolutions"
                                    value={data.social_facebook}
                                    onChange={(e) => setData('social_facebook', e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">Telegram Channel / Bot URL</label>
                                <Input
                                    type="url"
                                    placeholder="https://t.me/shebasolutions"
                                    value={data.social_telegram}
                                    onChange={(e) => setData('social_telegram', e.target.value)}
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">GitHub URL</label>
                                <Input
                                    type="url"
                                    placeholder="https://github.com/shebasolutions"
                                    value={data.social_github}
                                    onChange={(e) => setData('social_github', e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                </Card>

                {/* 4. SEO Metadata Defaults */}
                <Card className="p-6 space-y-4">
                    <div className="flex items-center gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                        <Shield className="w-5 h-5 text-cyan-500" />
                        <h3 className="font-bold text-base text-slate-900 dark:text-white">
                            Global SEO & Social Fallbacks
                        </h3>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                            Default Page Meta Title
                        </label>
                        <Input
                            value={data.seo_meta_title}
                            onChange={(e) => setData('seo_meta_title', e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                            Default Meta Description
                        </label>
                        <Textarea
                            rows={3}
                            value={data.seo_meta_description}
                            onChange={(e) => setData('seo_meta_description', e.target.value)}
                        />
                    </div>
                </Card>

                {/* 5. AI Assistant Configuration */}
                <Card className="p-6 space-y-4">
                    <div className="flex items-center gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                        <Bot className="w-5 h-5 text-purple-500" />
                        <h3 className="font-bold text-base text-slate-900 dark:text-white">
                            Sheba AI Assistant Persona & Knowledge
                        </h3>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                            Claude AI System Prompt
                        </label>
                        <Textarea
                            rows={4}
                            value={data.ai_system_prompt}
                            onChange={(e) => setData('ai_system_prompt', e.target.value)}
                        />
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                            Controls the conversational persona, pricing suggestions, and qualification rules for the floating AI widget.
                        </p>
                    </div>
                </Card>

                <div className="flex justify-end">
                    <Button type="submit" size="lg" disabled={processing}>
                        <Save className="w-4 h-4 mr-2" />
                        {processing ? 'Saving Settings...' : 'Save All Settings & Branding'}
                    </Button>
                </div>
            </form>
        </AdminLayout>
    );
}
