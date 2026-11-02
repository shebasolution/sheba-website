import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useTheme, type Theme } from '@/hooks/useTheme';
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
} from 'lucide-react';

interface SettingsProps {
    settings?: Record<string, string>;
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

    const { data, setData, post, processing } = useForm({
        company_name: s.company_name || 'Sheba Solutions',
        contact_email: s.contact_email || 'contact@shebasolution.com',
        contact_phone: s.contact_phone || '+251 911 000 000',
        contact_whatsapp: s.contact_whatsapp || '+251 911 000 000',
        office_address: s.office_address || 'Bole Sub-City, Addis Ababa, Ethiopia',
        seo_meta_title: s.seo_meta_title || 'Sheba Solutions | Intelligent Software & Agentic AI',
        seo_meta_description:
            s.seo_meta_description ||
            'We build enterprise ERP platforms, bespoke software, and autonomous Agentic AI systems.',
        ai_system_prompt:
            s.ai_system_prompt ||
            'You are Sheba AI, the lead architectural consultant for Sheba Solutions. You guide clients toward high-impact enterprise software and collect lead information.',
        primary_brand_color: s.primary_brand_color || '#107f77',
        primary_button_text_color: s.primary_button_text_color || '#ffffff',
        default_theme: (s.default_theme as Theme) || 'system',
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

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/settings');
    };

    return (
        <AdminLayout
            title="System Configuration & Branding"
            subtitle="Manage global brand colors, light/dark themes, corporate contact channels, and AI persona."
        >
            <Head title="System Settings & Branding - Sheba Admin" />

            <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl">
                {/* 1. Global Brand Colors & Visual Theme */}
                <Card className="p-6 space-y-6 border-amber-500/20">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                        <div className="flex items-center gap-2">
                            <Palette className="w-5 h-5 text-amber-500" />
                            <h3 className="font-bold text-base text-slate-900 dark:text-white">
                                Global Brand Colors & Theme Modes
                            </h3>
                        </div>
                        <Badge variant="outline" className="text-[10px] font-mono border-amber-500/30 text-amber-500">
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
                                                ? 'border-slate-900 dark:border-white ring-2 ring-amber-500 bg-amber-500/5'
                                                : 'border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 bg-white dark:bg-slate-900/60'
                                        }`}
                                    >
                                        <div
                                            className="w-7 h-7 rounded-full flex items-center justify-center text-white font-bold shadow-sm shrink-0"
                                            style={{ backgroundColor: preset.hex }}
                                        >
                                            {isSelected && <Check className="w-4 h-4 text-white drop-shadow-md" />}
                                        </div>
                                        <div className="overflow-hidden">
                                            <div className="font-bold text-xs truncate text-slate-900 dark:text-white">
                                                {preset.name}
                                            </div>
                                            <div className="text-[10px] text-slate-500 font-mono">
                                                {preset.hex}
                                            </div>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Custom Hex Picker */}
                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
                        <label className="text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 whitespace-nowrap">
                            Custom Brand Color:
                        </label>
                        <div className="flex items-center gap-2">
                            <input
                                type="color"
                                value={data.primary_brand_color}
                                onChange={(e) => handleSelectColor(e.target.value)}
                                className="w-9 h-9 rounded-lg border border-slate-300 dark:border-slate-700 p-0.5 cursor-pointer bg-transparent"
                            />
                            <Input
                                value={data.primary_brand_color}
                                onChange={(e) => handleSelectColor(e.target.value)}
                                className="w-32 font-mono text-xs uppercase"
                                placeholder="#107F77"
                            />
                        </div>
                    </div>

                    {/* Primary Button Text Color Selection */}
                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300">
                            Primary Button Text Color
                        </label>
                        <div className="flex flex-wrap items-center gap-3">
                            <button
                                type="button"
                                onClick={() => handleSelectTextColor('#ffffff')}
                                className={`px-3.5 py-2 rounded-xl border text-xs font-semibold flex items-center gap-2 cursor-pointer transition ${
                                    data.primary_button_text_color.toLowerCase() === '#ffffff'
                                        ? 'border-amber-500 ring-2 ring-amber-500/20 bg-amber-500/10'
                                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                                }`}
                            >
                                <span className="w-4 h-4 rounded-full border border-slate-300 bg-white inline-block shrink-0 shadow-xs" />
                                <span>Pure White (#FFFFFF)</span>
                                {data.primary_button_text_color.toLowerCase() === '#ffffff' && <Check className="w-3.5 h-3.5 text-amber-500" />}
                            </button>

                            <button
                                type="button"
                                onClick={() => handleSelectTextColor('#0f172a')}
                                className={`px-3.5 py-2 rounded-xl border text-xs font-semibold flex items-center gap-2 cursor-pointer transition ${
                                    data.primary_button_text_color.toLowerCase() === '#0f172a'
                                        ? 'border-amber-500 ring-2 ring-amber-500/20 bg-amber-500/10'
                                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                                }`}
                            >
                                <span className="w-4 h-4 rounded-full bg-slate-900 inline-block shrink-0 shadow-xs" />
                                <span>Obsidian Black (#0F172A)</span>
                                {data.primary_button_text_color.toLowerCase() === '#0f172a' && <Check className="w-3.5 h-3.5 text-amber-500" />}
                            </button>

                            <div className="flex items-center gap-2 ml-auto sm:ml-0">
                                <span className="text-xs text-slate-500 font-medium">Custom Text:</span>
                                <input
                                    type="color"
                                    value={data.primary_button_text_color}
                                    onChange={(e) => handleSelectTextColor(e.target.value)}
                                    className="w-8 h-8 rounded-lg border border-slate-300 dark:border-slate-700 p-0.5 cursor-pointer bg-transparent"
                                />
                                <Input
                                    value={data.primary_button_text_color}
                                    onChange={(e) => handleSelectTextColor(e.target.value)}
                                    className="w-28 font-mono text-xs uppercase"
                                    placeholder="#FFFFFF"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Default Appearance Mode */}
                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-3">
                            Default Site Appearance Mode
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <button
                                type="button"
                                onClick={() => handleSelectTheme('system')}
                                className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition cursor-pointer ${
                                    data.default_theme === 'system'
                                        ? 'border-amber-500 ring-2 ring-amber-500/20 bg-amber-500/10'
                                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60'
                                }`}
                            >
                                <Monitor className="w-5 h-5 text-slate-500" />
                                <div>
                                    <div className="font-bold text-xs text-slate-900 dark:text-white">System Auto</div>
                                    <div className="text-[10px] text-slate-500">Matches visitor OS</div>
                                </div>
                            </button>

                            <button
                                type="button"
                                onClick={() => handleSelectTheme('dark')}
                                className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition cursor-pointer ${
                                    data.default_theme === 'dark'
                                        ? 'border-amber-500 ring-2 ring-amber-500/20 bg-amber-500/10'
                                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60'
                                }`}
                            >
                                <Moon className="w-5 h-5 text-indigo-400" />
                                <div>
                                    <div className="font-bold text-xs text-slate-900 dark:text-white">Dark Mode</div>
                                    <div className="text-[10px] text-slate-500">Obsidian luxury</div>
                                </div>
                            </button>

                            <button
                                type="button"
                                onClick={() => handleSelectTheme('light')}
                                className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition cursor-pointer ${
                                    data.default_theme === 'light'
                                        ? 'border-amber-500 ring-2 ring-amber-500/20 bg-amber-500/10'
                                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60'
                                }`}
                            >
                                <Sun className="w-5 h-5 text-amber-500" />
                                <div>
                                    <div className="font-bold text-xs text-slate-900 dark:text-white">Light Mode</div>
                                    <div className="text-[10px] text-slate-500">Clean & crisp</div>
                                </div>
                            </button>
                        </div>
                    </div>

                    {/* Live Preview Card */}
                    <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-3">
                        <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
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

                {/* 2. Corporate Identity & Communication */}
                <Card className="p-6 space-y-4">
                    <div className="flex items-center gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                        <Globe className="w-5 h-5 text-amber-500" />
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
                                Voice Phone Support
                            </label>
                            <Input
                                value={data.contact_phone}
                                onChange={(e) => setData('contact_phone', e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                WhatsApp Direct Number
                            </label>
                            <Input
                                value={data.contact_whatsapp}
                                onChange={(e) => setData('contact_whatsapp', e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                            Physical Headquarters Address
                        </label>
                        <Input
                            value={data.office_address}
                            onChange={(e) => setData('office_address', e.target.value)}
                        />
                    </div>
                </Card>

                {/* 3. SEO Metadata Defaults */}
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

                {/* 4. AI Assistant Configuration */}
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
                        <p className="text-[11px] text-slate-500 mt-1">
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
