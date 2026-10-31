import React from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import { PublicLayout } from '@/layouts/PublicLayout';
import { FaqItem, PageProps } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
    Mail,
    Phone,
    MapPin,
    MessageCircle,
    Send,
    CheckCircle2,
    AlertCircle,
    HelpCircle,
    Clock,
} from 'lucide-react';

interface ContactProps {
    services: Array<{ name: string; slug: string }>;
    faqs: FaqItem[];
}

export default function Contact({ services, faqs }: ContactProps) {
    const { flash, company } = usePage<PageProps>().props;

    const { data, setData, post, processing, errors, reset, recentlySuccessful } = useForm({
        name: '',
        email: '',
        phone: '',
        company: '',
        service_interested: '',
        budget_range: '',
        message: '',
        website_url_hp: '', // Honeypot field for anti-spam bots
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/contact', {
            onSuccess: () => reset(),
        });
    };

    const budgetRanges = [
        '< $5,000 USD',
        '$5,000 - $15,000 USD',
        '$15,000 - $35,000 USD',
        '$35,000 - $75,000 USD',
        '$75,000+ USD (Enterprise Tier)',
    ];

    return (
        <PublicLayout>
            <Head>
                <title>Contact Engineering & Architectural Advisory | Sheba Solutions</title>
                <meta
                    name="description"
                    content="Contact Sheba Solutions engineering team. Offices in Addis Ababa, Ethiopia with international client deployments."
                />
            </Head>

            {/* Header */}
            <section className="pt-12 pb-16 border-b border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
                    <Badge variant="outline" className="text-amber-600 dark:text-amber-400 border-amber-500/30">
                        Direct Architectural Connection
                    </Badge>
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Start Your Engineering Discovery
                    </h1>
                    <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-300">
                        Whether you need a custom enterprise ERP, autonomous agentic workflow, or offline-first mobile architecture, we respond within 24 business hours.
                    </p>
                </div>
            </section>

            {/* Main Contact Grid */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        {/* Left: Contact Info & Channels */}
                        <div className="lg:col-span-5 space-y-8">
                            <div>
                                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                                    Engineering Headquarters
                                </h2>
                                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
                                    Our core team operates out of Addis Ababa with client systems deployed across East Africa, Europe, and the Middle East.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <Card className="p-4 flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shrink-0">
                                        <MapPin className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-sm text-slate-900 dark:text-white">Addis Ababa, Ethiopia</h3>
                                        <p className="text-xs text-slate-500">Bole Sub-City, Addis Ababa</p>
                                    </div>
                                </Card>

                                <Card className="p-4 flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-500 shrink-0">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-sm text-slate-900 dark:text-white">Email Us</h3>
                                        <a href={`mailto:${company?.email || 'contact@shebasolutions.com'}`} className="text-xs text-amber-500 hover:underline">
                                            {company?.email || 'contact@shebasolutions.com'}
                                        </a>
                                    </div>
                                </Card>

                                <Card className="p-4 flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 shrink-0">
                                        <Phone className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-sm text-slate-900 dark:text-white">Phone Support</h3>
                                        <a href={`tel:${company?.phone || '+251911000000'}`} className="text-xs text-slate-600 dark:text-slate-300 hover:text-amber-500">
                                            {company?.phone || '+251 911 000 000'}
                                        </a>
                                    </div>
                                </Card>

                                <Card className="p-4 flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 shrink-0">
                                        <MessageCircle className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-sm text-slate-900 dark:text-white">WhatsApp Direct</h3>
                                        <a
                                            href={`https://wa.me/${(company?.whatsapp || '251911000000').replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                                                'Hello Sheba Solutions, I would like to inquire about an engineering project.'
                                            )}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-xs text-emerald-500 hover:underline inline-flex items-center gap-1 font-semibold"
                                        >
                                            <span>Chat with Lead Architect</span>
                                        </a>
                                    </div>
                                </Card>
                            </div>

                            <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-3 text-xs text-slate-500">
                                <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                                <span>Typical reply window: Under 24 business hours</span>
                            </div>
                        </div>

                        {/* Right: Contact Form */}
                        <div className="lg:col-span-7">
                            <Card className="p-8 border-amber-500/30 shadow-xl">
                                {flash?.success && (
                                    <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-3 text-emerald-400 text-sm">
                                        <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                                        <div>
                                            <div className="font-bold">Message Received!</div>
                                            <div>{flash.success}</div>
                                        </div>
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} className="space-y-5">
                                    {/* Honeypot field (hidden from humans, catches automated spam bots) */}
                                    <div className="hidden" aria-hidden="true">
                                        <input
                                            type="text"
                                            name="website_url_hp"
                                            tabIndex={-1}
                                            autoComplete="off"
                                            value={data.website_url_hp}
                                            onChange={(e) => setData('website_url_hp', e.target.value)}
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                                                Your Full Name *
                                            </label>
                                            <Input
                                                required
                                                placeholder="e.g. Abebe Bikila"
                                                value={data.name}
                                                onChange={(e) => setData('name', e.target.value)}
                                            />
                                            {errors.name && (
                                                <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                                                Corporate Email *
                                            </label>
                                            <Input
                                                required
                                                type="email"
                                                placeholder="name@company.com"
                                                value={data.email}
                                                onChange={(e) => setData('email', e.target.value)}
                                            />
                                            {errors.email && (
                                                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                                                Phone / WhatsApp Number
                                            </label>
                                            <Input
                                                placeholder="+251 9... or international"
                                                value={data.phone}
                                                onChange={(e) => setData('phone', e.target.value)}
                                            />
                                            {errors.phone && (
                                                <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                                                Company / Organization
                                            </label>
                                            <Input
                                                placeholder="e.g. Nile Logistics Plc"
                                                value={data.company}
                                                onChange={(e) => setData('company', e.target.value)}
                                            />
                                            {errors.company && (
                                                <p className="text-red-500 text-xs mt-1">{errors.company}</p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                                                Service of Interest
                                            </label>
                                            <select
                                                className="w-full px-3 py-2 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                                                value={data.service_interested}
                                                onChange={(e) => setData('service_interested', e.target.value)}
                                            >
                                                <option value="">Select a service...</option>
                                                {services.map((s) => (
                                                    <option key={s.slug} value={s.name}>
                                                        {s.name}
                                                    </option>
                                                ))}
                                                <option value="Other Custom Inquiry">Other Custom Inquiry</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                                                Indicative Budget Range
                                            </label>
                                            <select
                                                className="w-full px-3 py-2 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                                                value={data.budget_range}
                                                onChange={(e) => setData('budget_range', e.target.value)}
                                            >
                                                <option value="">Select a range...</option>
                                                {budgetRanges.map((b) => (
                                                    <option key={b} value={b}>
                                                        {b}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                                            Project Brief or Architectural Scope *
                                        </label>
                                        <Textarea
                                            required
                                            rows={5}
                                            placeholder="Tell us about the problem you are solving, existing systems, user counts, and target go-live date..."
                                            value={data.message}
                                            onChange={(e) => setData('message', e.target.value)}
                                        />
                                        {errors.message && (
                                            <p className="text-red-500 text-xs mt-1">{errors.message}</p>
                                        )}
                                    </div>

                                    <Button
                                        type="submit"
                                        size="lg"
                                        className="w-full shadow-lg shadow-amber-500/20"
                                        disabled={processing}
                                    >
                                        <Send className="w-4 h-4 mr-2" />
                                        {processing ? 'Submitting to CRM...' : 'Transmit Project Brief'}
                                    </Button>

                                    <p className="text-center text-xs text-slate-500 pt-2">
                                        Protected by Zero-Trust encryption. We sign mutual NDAs prior to deep technical architecture reviews.
                                    </p>
                                </form>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick FAQs */}
            {faqs && faqs.length > 0 && (
                <section className="py-16 bg-slate-100/50 dark:bg-slate-900/30 border-t border-slate-200 dark:border-slate-800">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-10">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                                Frequently Asked Questions Before Engaging
                            </h2>
                        </div>
                        <div className="space-y-4">
                            {faqs.map((faq) => (
                                <Card key={faq.id} className="p-6">
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                        <HelpCircle className="w-4 h-4 text-amber-500" />
                                        <span>{faq.question}</span>
                                    </h3>
                                    <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 pl-6 leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </PublicLayout>
    );
}
