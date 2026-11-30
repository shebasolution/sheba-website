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
    HelpCircle,
    Clock,
    Bot,
} from 'lucide-react';

interface ContactProps {
    services: Array<{ name: string; slug: string }>;
    products?: Array<{ name: string; slug: string }>;
    faqs: FaqItem[];
    preselectedInterest?: string;
    meta?: {
        title?: string;
        description?: string;
    };
}

export default function Contact({
    services,
    products = [],
    faqs,
    preselectedInterest = '',
    meta,
}: ContactProps) {
    const { flash, company } = usePage<PageProps>().props;
    const companyName = company?.name || 'Sheba Solutions';
    const address = company?.address || 'Bole Sub-City, Addis Ababa, Ethiopia';
    const email = company?.email || 'contact@shebasolution.com';
    const phone = company?.phone || '+251 911 000 000';
    const whatsappDigits = (company?.whatsapp || '251911000000').replace(/[^0-9]/g, '') || '251911000000';
    const aiEnabled = company?.ai_enabled !== false;

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        phone: '',
        company: '',
        service_interested: preselectedInterest || '',
        message: '',
        website_url_hp: '', // Honeypot anti-spam field
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/contact', {
            onSuccess: () => reset('name', 'email', 'phone', 'company', 'message'),
        });
    };

    return (
        <PublicLayout>
            <Head>
                <title>{meta?.title || `Contact Us | ${companyName}`}</title>
                <meta
                    name="description"
                    content={meta?.description || `Get in touch with ${companyName} to discuss your software, ERP, Odoo, or AI project requirements.`}
                />
            </Head>

            {/* Header */}
            <section className="relative overflow-hidden py-14 md:py-20 border-b border-slate-200/80 dark:border-slate-800/80 hero-mesh">
                <div
                    className="absolute inset-0 sheba-tech-grid opacity-45 dark:opacity-25 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
                    aria-hidden="true"
                />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
                    <Badge variant="brand" className="text-xs">
                        Get In Touch
                    </Badge>
                    <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Let’s Start a Conversation
                    </h1>
                    <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-300">
                        Have a project in mind or want to learn more about our software products and services? Tell us what your organization needs and we will follow up promptly.
                    </p>
                </div>
            </section>

            {/* Main Contact Grid */}
            <section className="py-16 md:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        {/* Left: Contact Channels */}
                        <div className="lg:col-span-5 space-y-6">
                            <div>
                                <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                                    Direct Contact Channels
                                </h2>
                                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
                                    Reach {companyName} directly via email, phone, WhatsApp, or visit our office.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <Card className="p-4 flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-600 dark:text-brand-400 shrink-0">
                                        <MapPin className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-sm text-slate-900 dark:text-white">Office Address</h3>
                                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{address}</p>
                                    </div>
                                </Card>

                                <Card className="p-4 flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-600 dark:text-brand-400 shrink-0">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-sm text-slate-900 dark:text-white">Email</h3>
                                        <a href={`mailto:${email}`} className="text-xs text-brand-600 dark:text-brand-400 hover:underline mt-0.5 inline-block">
                                            {email}
                                        </a>
                                    </div>
                                </Card>

                                <Card className="p-4 flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-600 dark:text-brand-400 shrink-0">
                                        <Phone className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-sm text-slate-900 dark:text-white">Phone</h3>
                                        <a href={`tel:${phone.replace(/\s+/g, '')}`} className="text-xs text-slate-600 dark:text-slate-300 hover:text-brand-500 mt-0.5 inline-block">
                                            {phone}
                                        </a>
                                    </div>
                                </Card>

                                <Card className="p-4 flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 shrink-0">
                                        <MessageCircle className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-sm text-slate-900 dark:text-white">WhatsApp</h3>
                                        <a
                                            href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
                                                `Hello ${companyName}, I would like to discuss a software project or product.`
                                            )}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-xs text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1 font-semibold mt-0.5"
                                        >
                                            <span>Message us on WhatsApp</span>
                                        </a>
                                    </div>
                                </Card>
                            </div>

                            {aiEnabled && (
                                <Card className="p-4 bg-brand-500/[0.05] dark:bg-brand-500/10 border-brand-500/20 flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-3 text-xs">
                                        <Bot className="w-5 h-5 text-brand-500 shrink-0" />
                                        <span className="text-slate-700 dark:text-slate-200 font-medium">
                                            Need instant answers about our services or products?
                                        </span>
                                    </div>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        onClick={() => window.dispatchEvent(new CustomEvent('sheba:open-ai-chat'))}
                                        className="shrink-0"
                                    >
                                        Ask Sheba AI
                                    </Button>
                                </Card>
                            )}

                            <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
                                <Clock className="w-4 h-4 text-brand-500 shrink-0" />
                                <span>We typically respond to new inquiries within one business day.</span>
                            </div>
                        </div>

                        {/* Right: Clean Inquiry Form */}
                        <div className="lg:col-span-7">
                            <Card className="p-6 sm:p-8 shadow-lg bg-white dark:bg-slate-900/70">
                                {flash?.success && (
                                    <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-3 text-emerald-700 dark:text-emerald-300 text-sm">
                                        <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                                        <div>
                                            <div className="font-bold">Inquiry Submitted</div>
                                            <div>{flash.success}</div>
                                        </div>
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} className="space-y-5">
                                    {/* Honeypot anti-spam field */}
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
                                                Full Name *
                                            </label>
                                            <Input
                                                required
                                                placeholder="Your full name"
                                                value={data.name}
                                                onChange={(e) => setData('name', e.target.value)}
                                            />
                                            {errors.name && (
                                                <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                                                Email Address *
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
                                                Phone Number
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
                                                placeholder="Organization name"
                                                value={data.company}
                                                onChange={(e) => setData('company', e.target.value)}
                                            />
                                            {errors.company && (
                                                <p className="text-red-500 text-xs mt-1">{errors.company}</p>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                                            Service or Product of Interest
                                        </label>
                                        <select
                                            className="w-full h-10 px-3 py-2 text-sm rounded-lg bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
                                            value={data.service_interested}
                                            onChange={(e) => setData('service_interested', e.target.value)}
                                        >
                                            <option value="">Select a service or product...</option>
                                            <optgroup label="Services">
                                                {services.map((s) => (
                                                    <option key={`s-${s.slug}`} value={s.name}>
                                                        {s.name}
                                                    </option>
                                                ))}
                                            </optgroup>
                                            {products.length > 0 && (
                                                <optgroup label="Products">
                                                    {products.map((p) => (
                                                        <option key={`p-${p.slug}`} value={p.name}>
                                                            {p.name}
                                                        </option>
                                                    ))}
                                                </optgroup>
                                            )}
                                            <option value="General Inquiry">General Inquiry</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                                            Project Description or Message *
                                        </label>
                                        <Textarea
                                            required
                                            rows={5}
                                            placeholder="Share a brief overview of what you are looking to build or improve..."
                                            value={data.message}
                                            onChange={(e) => setData('message', e.target.value)}
                                        />
                                        {errors.message && (
                                            <p className="text-red-500 text-xs mt-1">{errors.message}</p>
                                        )}
                                    </div>

                                    <Button
                                        type="submit"
                                        variant="brand"
                                        size="lg"
                                        className="w-full"
                                        disabled={processing}
                                    >
                                        <Send className="w-4 h-4 mr-2" />
                                        {processing ? 'Sending Inquiry...' : 'Send Message'}
                                    </Button>
                                </form>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick FAQs */}
            {faqs && faqs.length > 0 && (
                <section id="faq" className="py-16 bg-white dark:bg-[#070b16] border-t border-slate-200/80 dark:border-slate-800/80">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-10">
                            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                                Frequently Asked Questions
                            </h2>
                        </div>
                        <div className="space-y-4">
                            {faqs.map((faq) => (
                                <Card key={faq.id} className="p-6 bg-slate-50/50 dark:bg-slate-900/60">
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                        <HelpCircle className="w-4 h-4 text-brand-500 shrink-0" />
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
