import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { PublicLayout } from '@/layouts/PublicLayout';
import { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ProductVisual } from '@/components/public/ProductVisual';
import {
    ArrowLeft,
    ArrowRight,
    Bot,
    CheckCircle2,
    ExternalLink,
} from 'lucide-react';

interface ProductShowProps {
    product: Product;
    relatedProducts: Product[];
    meta?: {
        title?: string;
        description?: string;
    };
}

export default function Show({ product, relatedProducts, meta }: ProductShowProps) {
    return (
        <PublicLayout>
            <Head>
                <title>{meta?.title || `${product.name} | Sheba Solutions Products`}</title>
                <meta
                    name="description"
                    content={meta?.description || product.tagline}
                />
            </Head>

            {/* Product Hero */}
            <section className="relative overflow-hidden py-12 md:py-20 border-b border-slate-200/80 dark:border-slate-800/80 hero-mesh">
                <div
                    className="absolute inset-0 sheba-tech-grid opacity-40 dark:opacity-25 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
                    aria-hidden="true"
                />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <Link
                        href="/products"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 mb-8 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span>All Products</span>
                    </Link>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                        <div className="lg:col-span-7 space-y-5">
                            <Badge variant="brand" className="text-xs">
                                {product.category}
                            </Badge>

                            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                                {product.name}
                            </h1>

                            <p className="text-lg font-medium text-brand-600 dark:text-brand-400">
                                {product.tagline}
                            </p>

                            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                                {product.description}
                            </p>

                            {product.highlights && product.highlights.length > 0 && (
                                <div className="flex flex-wrap gap-2 pt-1">
                                    {product.highlights.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}

                            <div className="pt-3 flex flex-wrap items-center gap-3.5">
                                <Link href={`/contact?interest=${encodeURIComponent(product.name)}`}>
                                    <Button size="lg" variant="brand">
                                        <span>Request Consultation / Demo</span>
                                        <ArrowRight className="w-4 h-4 ml-1.5" />
                                    </Button>
                                </Link>

                                {product.external_url && (
                                    <a href={product.external_url} target="_blank" rel="noopener noreferrer">
                                        <Button size="lg" variant="outline">
                                            <span>Visit Product Website</span>
                                            <ExternalLink className="w-4 h-4 ml-1.5" />
                                        </Button>
                                    </a>
                                )}

                                <Button
                                    type="button"
                                    size="lg"
                                    variant="ghost"
                                    onClick={() =>
                                        window.dispatchEvent(
                                            new CustomEvent('sheba:open-ai-chat', {
                                                detail: { prefill: `Tell me more about ${product.name}` },
                                            })
                                        )
                                    }
                                >
                                    <Bot className="w-4 h-4 mr-1.5 text-brand-500" />
                                    <span>Ask Sheba AI</span>
                                </Button>
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl">
                                <ProductVisual product={product} className="h-72 sm:h-80 border-b-0" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Capabilities */}
            {product.features && product.features.length > 0 && (
                <section className="py-16 md:py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-2xl mb-12 space-y-2">
                            <Badge variant="brand" className="text-xs">
                                Core Capabilities
                            </Badge>
                            <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                                What {product.name} Includes
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {product.features.map((feat, idx) => (
                                <Card key={idx} className="p-6 space-y-2.5 bg-white dark:bg-slate-900/60">
                                    <div className="flex items-center gap-2.5">
                                        <div className="h-8 w-8 rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center shrink-0">
                                            <CheckCircle2 className="h-4 w-4" />
                                        </div>
                                        <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                                            {feat.title}
                                        </h3>
                                    </div>
                                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pl-10">
                                        {feat.description}
                                    </p>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Related Products */}
            {relatedProducts && relatedProducts.length > 0 && (
                <section className="py-16 bg-white dark:bg-[#070b16] border-t border-slate-200/80 dark:border-slate-800/80">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                                Explore Other Sheba Products
                            </h2>
                            <Link href="/products" className="text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline">
                                View all products
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {relatedProducts.map((item) => (
                                <Card key={item.id} className="overflow-hidden flex flex-col justify-between group">
                                    <div>
                                        <ProductVisual product={item} className="h-40" />
                                        <div className="p-5 space-y-2">
                                            <span className="text-[10px] font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                                                {item.category}
                                            </span>
                                            <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                                                {item.name}
                                            </h3>
                                            <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                                                {item.tagline}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="px-5 pb-5">
                                        <Link href={`/products/${item.slug}`}>
                                            <Button variant="brandGradient" size="sm" className="w-full justify-between rounded-xl">
                                                <span>View Product</span>
                                                <ArrowRight className="w-3.5 h-3.5" />
                                            </Button>
                                        </Link>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </PublicLayout>
    );
}

