import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { PublicLayout } from '@/layouts/PublicLayout';
import { Post } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    Clock,
    Calendar,
    User,
    ArrowLeft,
    Share2,
    Copy,
    Check,
    ChevronRight,
} from 'lucide-react';

interface BlogShowProps {
    post: Post;
    relatedPosts: Post[];
}

export default function Show({ post, relatedPosts }: BlogShowProps) {
    const [copied, setCopied] = React.useState(false);

    const handleCopyLink = () => {
        if (typeof window !== 'undefined') {
            navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <PublicLayout>
            <Head>
                <title>{post.meta_title || `${post.title} | Sheba Solutions Insights`}</title>
                <meta
                    name="description"
                    content={post.meta_description || post.excerpt}
                />
            </Head>

            {/* Post Header */}
            <section className="pt-12 pb-16 border-b border-slate-200 dark:border-slate-800 bg-slate-100/40 dark:bg-slate-900/40">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-amber-500 mb-6 transition"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back to all insights</span>
                    </Link>

                    <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-3">
                            <Badge variant="default" className="capitalize text-xs">
                                {post.category}
                            </Badge>
                            <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" />
                                {post.reading_time_minutes} min read
                            </span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                            {post.title}
                        </h1>

                        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                            {post.excerpt}
                        </p>

                        <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center font-bold text-amber-500">
                                    {(post.author?.name || 'S').charAt(0)}
                                </div>
                                <div>
                                    <div className="font-semibold text-slate-900 dark:text-white">
                                        {post.author?.name || 'Sheba Architecture Fleet'}
                                    </div>
                                    <div>Published in {post.category}</div>
                                </div>
                            </div>

                            {/* Share Buttons */}
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-8 text-xs gap-1.5"
                                    onClick={handleCopyLink}
                                >
                                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                                    <span>{copied ? 'Copied' : 'Share Link'}</span>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Post Body Content */}
            <section className="py-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <article className="prose prose-slate dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 leading-relaxed space-y-6">
                        {/* If post content has html or paragraphs, render smoothly */}
                        <div
                            className="space-y-6 text-base sm:text-lg leading-relaxed"
                            dangerouslySetInnerHTML={{
                                __html: post.content
                                    .split('\n\n')
                                    .map((p) => `<p class="leading-relaxed mb-4">${p.replace(/\n/g, '<br/>')}</p>`)
                                    .join(''),
                            }}
                        />
                    </article>

                    {/* Tags */}
                    {post.tags && (
                        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-2">
                            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mr-2">
                                Topics:
                            </span>
                            {post.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="px-3 py-1 rounded-lg bg-slate-200 dark:bg-slate-800 text-xs font-mono text-slate-700 dark:text-slate-300"
                                >
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Related Posts */}
            {relatedPosts && relatedPosts.length > 0 && (
                <section className="py-16 bg-slate-100/50 dark:bg-slate-900/30 border-t border-slate-200 dark:border-slate-800">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                                Related Insights
                            </h2>
                            <Link href="/blog" className="text-sm text-amber-500 font-semibold hover:text-amber-400">
                                View all insights
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {relatedPosts.map((rPost) => (
                                <Card key={rPost.id} className="p-6 space-y-3 hover:border-amber-500/40 transition">
                                    <Badge variant="default" className="text-[10px] capitalize">
                                        {rPost.category}
                                    </Badge>
                                    <h3 className="font-bold text-base text-slate-900 dark:text-white">
                                        <Link href={`/blog/${rPost.slug}`} className="hover:text-amber-500">
                                            {rPost.title}
                                        </Link>
                                    </h3>
                                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                                        {rPost.excerpt}
                                    </p>
                                    <div className="pt-2">
                                        <Link
                                            href={`/blog/${rPost.slug}`}
                                            className="text-xs font-semibold text-amber-500 inline-flex items-center gap-1"
                                        >
                                            <span>Read</span>
                                            <ChevronRight className="w-3.5 h-3.5" />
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
