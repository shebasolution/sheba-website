import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { PublicLayout } from '@/layouts/PublicLayout';
import { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ProductVisual } from '@/components/public/ProductVisual';
import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';

interface ProductsIndexProps {
    products: Product[];
    categories: string[];
    currentCategory: string;
    meta?: {
        title?: string;
        description?: string;
    };
}

export default function Index({ products, categories, currentCategory, meta }: ProductsIndexProps) {
    const handleFilter = (category: string) => {
        router.get('/products', category === 'all' ? {} : { category }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    return (
        <PublicLayout>
            <Head>
                <title>{meta?.title || 'Software Products & Platforms | Sheba Solutions'}</title>
                <meta
                    name="description"
                    content={meta?.description || 'Explore Sheba Solutions business software products.'}
                />
            </Head>

            {/* Page Header */}
            <section className="relative overflow-hidden py-14 md:py-20 border-b border-slate-200/80 dark:border-slate-800/80 hero-mesh">
                <div
                    className="absolute inset-0 sheba-tech-grid opacity-45 dark:opacity-25 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
                    aria-hidden="true"
                />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
                    <Badge variant="brand" className="text-xs">
                        Official Software Products
                    </Badge>
                    <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Purpose-Built Systems for Modern Organizations
                    </h1>
                    <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-300">
                        Explore our industry-focused software platforms designed to streamline operations across networking, hospitality, healthcare, education, fitness, salons, and recruitment.
                    </p>

                    {categories && categories.length > 1 && (
                        <div className="pt-4 flex flex-wrap justify-center gap-2">
                            <button
                                type="button"
                                onClick={() => handleFilter('all')}
                                className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                                    currentCategory === 'all'
                                        ? 'bg-[var(--brand-primary,#107f77)] text-[var(--brand-foreground,#ffffff)] shadow-xs'
                                        : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-brand-500'
                                }`}
                            >
                                All Products
                            </button>
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => handleFilter(cat)}
                                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                                        currentCategory === cat
                                            ? 'bg-[var(--brand-primary,#107f77)] text-[var(--brand-foreground,#ffffff)] shadow-xs'
                                            : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-brand-500'
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Products Grid */}
            <section className="py-16 md:py-20 bg-slate-50/75 dark:bg-[#050811]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {products.length === 0 ? (
                        <div className="text-center py-16 space-y-4">
                            <p className="text-slate-600 dark:text-slate-400">No products found in this category.</p>
                            <Button variant="outline" onClick={() => handleFilter('all')}>
                                View All Products
                            </Button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {products.map((product) => (
                                <Card
                                    key={product.id}
                                    className="overflow-hidden flex flex-col justify-between bg-white dark:bg-slate-900/80 border-slate-200/90 dark:border-slate-800 sheba-card-interactive group"
                                >
                                    <div>
                                        <ProductVisual product={product} className="h-56" />

                                        <div className="p-6 space-y-3">
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                                                    {product.category}
                                                </span>
                                                {product.external_url && (
                                                    <a
                                                        href={product.external_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-xs text-slate-500 dark:text-slate-400 hover:text-brand-500 inline-flex items-center gap-1"
                                                    >
                                                        <span>Website</span>
                                                        <ExternalLink className="h-3 w-3" />
                                                    </a>
                                                )}
                                            </div>

                                            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                                                <Link href={`/products/${product.slug}`}>{product.name}</Link>
                                            </h2>

                                            <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                                                {product.tagline}
                                            </p>

                                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                                                {product.description}
                                            </p>

                                            {product.features && product.features.length > 0 && (
                                                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                                                    {product.features.slice(0, 3).map((feat, idx) => (
                                                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                                                            <CheckCircle2 className="w-3.5 h-3.5 text-brand-500 shrink-0 mt-0.5" />
                                                            <span>{feat.title}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="px-6 pb-6 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                                        <Link href={`/products/${product.slug}`} className="w-full block">
                                            <Button
                                                variant="brandGradient"
                                                size="default"
                                                className="w-full justify-between rounded-xl px-5"
                                            >
                                                <span>View Product</span>
                                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                            </Button>
                                        </Link>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}

