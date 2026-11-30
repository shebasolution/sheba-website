import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { PublicLayout } from '@/layouts/PublicLayout';
import { Post } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Clock, User, Calendar, BookOpen } from 'lucide-react';

interface PaginatedPosts {
    data: Post[];
    current_page: number;
    last_page: number;
    prev_page_url: string | null;
    next_page_url: string | null;
}

interface BlogIndexProps {
    posts: PaginatedPosts;
    currentCategory: string;
}

const categories = [
    { label: 'All Articles', value: 'all' },
    { label: 'Agentic AI', value: 'Agentic AI' },
    { label: 'Enterprise ERP', value: 'Enterprise ERP' },
    { label: 'Cyber Security', value: 'Cyber Security' },
    { label: 'Software Architecture', value: 'Software Architecture' },
];

export default function Index({ posts, currentCategory }: BlogIndexProps) {
    const handleCategoryClick = (cat: string) => {
        router.get('/blog', cat === 'all' ? {} : { category: cat }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    return (
        <PublicLayout>
            <Head>
                <title>Engineering Blog & Insights | Sheba Solutions</title>
                <meta
                    name="description"
                    content="Deep dives into Agentic AI workflows, enterprise ERP architectures, offline-first sync pipelines, and pragmatic cyber security."
                />
            </Head>

            {/* Header */}
            <section className="pt-12 pb-16 border-b border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
                    <Badge variant="outline" className="text-amber-600 dark:text-amber-400 border-amber-500/30">
                        Technical Perspectives
                    </Badge>
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Insights From the Engineering Trenches
                    </h1>
                    <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-300">
                        Practical architectural insights, benchmarks, and real-world lessons from building enterprise software and AI systems in Africa and beyond.
                    </p>

                    {/* Filter Pills */}
                    <div className="pt-6 flex flex-wrap justify-center gap-2">
                        {categories.map((cat) => (
                            <button
                                key={cat.value}
                                onClick={() => handleCategoryClick(cat.value)}
                                className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
                                    currentCategory === cat.value
                                        ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                                        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 hover:border-amber-500'
                                }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Blog Posts Grid */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {posts.data.length === 0 ? (
                        <div className="text-center py-20">
                            <BookOpen className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                            <p className="text-slate-500 text-lg">No articles found in this category.</p>
                            <Button
                                variant="outline"
                                className="mt-4"
                                onClick={() => handleCategoryClick('all')}
                            >
                                View All Articles
                            </Button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {posts.data.map((post) => (
                                <Card
                                    key={post.id}
                                    className="overflow-hidden flex flex-col justify-between hover:border-amber-500/50 hover:shadow-xl transition group duration-200"
                                >
                                    <div className="p-6 space-y-4">
                                        <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                                            <Badge variant="default" className="text-[11px] capitalize">
                                                {post.category}
                                            </Badge>
                                            <div className="flex items-center gap-1">
                                                <Clock className="w-3.5 h-3.5" />
                                                <span>{post.reading_time_minutes} min read</span>
                                            </div>
                                        </div>

                                        <h2 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-amber-500 transition-colors">
                                            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                                        </h2>

                                        <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                                            {post.excerpt}
                                        </p>

                                        {/* Tags */}
                                        {post.tags && (
                                            <div className="flex flex-wrap gap-1 pt-2">
                                                {post.tags.slice(0, 3).map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="px-2 py-0.5 text-[10px] rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-mono"
                                                    >
                                                        #{tag}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <div className="p-6 pt-0 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                                            <User className="w-3.5 h-3.5" />
                                            <span>{post.author?.name || 'Sheba Architecture Fleet'}</span>
                                        </div>
                                        <Link
                                            href={`/blog/${post.slug}`}
                                            className="text-xs font-semibold text-amber-500 hover:text-amber-400 inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                                        >
                                            <span>Read</span>
                                            <ArrowRight className="w-3.5 h-3.5" />
                                        </Link>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    )}

                    {/* Pagination */}
                    {posts.last_page > 1 && (
                        <div className="flex items-center justify-center gap-4 mt-16">
                            {posts.prev_page_url && (
                                <Link href={posts.prev_page_url}>
                                    <Button variant="outline" size="sm">
                                        Previous
                                    </Button>
                                </Link>
                            )}
                            <span className="text-xs text-slate-500 dark:text-slate-400">
                                Page {posts.current_page} of {posts.last_page}
                            </span>
                            {posts.next_page_url && (
                                <Link href={posts.next_page_url}>
                                    <Button variant="outline" size="sm">
                                        Next
                                    </Button>
                                </Link>
                            )}
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
