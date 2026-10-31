import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Save, Settings, Bot, Shield, Globe, Mail, Phone, MessageSquare } from 'lucide-react';

interface SettingsProps {
    settings: Record<string, string>;
}

export default function Index({ settings }: SettingsProps) {
    const { data, setData, post, processing } = useForm({
        company_name: settings.company_name || 'Sheba Solutions',
        contact_email: settings.contact_email || 'contact@shebasolutions.com',
        contact_phone: settings.contact_phone || '+251 911 000 000',
        contact_whatsapp: settings.contact_whatsapp || '+251 911 000 000',
        office_address: settings.office_address || 'Bole Sub-City, Addis Ababa, Ethiopia',
        seo_meta_title: settings.seo_meta_title || 'Sheba Solutions | Intelligent Software & Agentic AI',
        seo_meta_description:
            settings.seo_meta_description ||
            'We build enterprise ERP platforms, bespoke software, and autonomous Agentic AI systems.',
        ai_system_prompt:
            settings.ai_system_prompt ||
            'You are Sheba AI, the lead architectural consultant for Sheba Solutions. You guide clients toward high-impact enterprise software and collect lead information.',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/settings');
    };

    return (
        <AdminLayout
            title="System Configuration & Settings"
            subtitle="Manage global corporate contact channels, SEO fallbacks, and AI assistant prompt persona."
        >
            <Head title="System Settings - Sheba Admin" />

            <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl">
                {/* Company & Channels */}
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

                {/* SEO Metadata Defaults */}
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

                {/* AI Assistant Configuration */}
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
                        {processing ? 'Saving Settings...' : 'Save Configuration'}
                    </Button>
                </div>
            </form>
        </AdminLayout>
    );
}
