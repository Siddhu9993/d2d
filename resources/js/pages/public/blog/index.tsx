import { Link } from '@inertiajs/react';
import { ArrowRight, BookOpen, Clock, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SectionHeading } from '@/components/public/SectionHeading';
import { SeoHead } from '@/components/public/SeoHead';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { PublicLayout } from '@/layouts/PublicLayout';
import { cn } from '@/lib/utils';
import type { BlogPost } from '@/types';

type BlogIndexProps = {
    posts: BlogPost[];
    categories: string[];
};

export default function BlogIndexPage({ posts, categories }: BlogIndexProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('All');

    const filteredPosts = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();

        return posts.filter((post) => {
            if (
                selectedCategory !== 'All' &&
                post.category !== selectedCategory
            ) {
                return false;
            }

            if (q === '') {
                return true;
            }

            return (
                post.title.toLowerCase().includes(q) ||
                post.excerpt.toLowerCase().includes(q) ||
                post.category.toLowerCase().includes(q) ||
                post.tags.some((t) => t.toLowerCase().includes(q))
            );
        });
    }, [posts, searchQuery, selectedCategory]);

    return (
        <PublicLayout>
            <SeoHead
                title="Technical Blog — Dream2Dev"
                description="Programming articles, architecture notes, and engineering fundamentals from Dream2Dev."
                path="/blog"
            />

            <section className="bg-[#050609] pt-12 pb-20 sm:pt-18 sm:pb-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="Technical Blog"
                        title="Engineering Notes &"
                        highlight="Programming Articles"
                        description="Deep dives into Java internals, Flutter architecture, SQL indexing, data structures, and practical software engineering."
                    />

                    <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0e101c]/90 p-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="relative w-full sm:max-w-xs">
                            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <Input
                                type="search"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search articles..."
                                aria-label="Search blog articles"
                                className="h-10 rounded-xl border-white/10 bg-[#050609] pl-10 text-sm text-white placeholder:text-slate-500"
                            />
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                            {['All', ...categories].map((category) => (
                                <button
                                    key={category}
                                    type="button"
                                    onClick={() =>
                                        setSelectedCategory(category)
                                    }
                                    className={cn(
                                        'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors',
                                        selectedCategory === category
                                            ? 'd2d-gradient-bg text-white'
                                            : 'bg-white/[0.05] text-slate-300 hover:bg-white/10 hover:text-[#00B8F8]',
                                    )}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>

                    {filteredPosts.length > 0 ? (
                        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {filteredPosts.map((post) => (
                                <article
                                    key={post.id}
                                    className="d2d-glass-card group flex h-full flex-col overflow-hidden rounded-2xl p-6"
                                >
                                    {post.featured_image_url && (
                                        <div className="-mx-6 -mt-6 mb-5 aspect-video overflow-hidden border-b border-white/10">
                                            <img
                                                src={post.featured_image_url}
                                                alt={post.title}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        </div>
                                    )}

                                    <div className="flex items-center justify-between gap-2">
                                        <Badge className="border border-[#00B8F8]/35 bg-[#00B8F8]/10 text-[#00B8F8]">
                                            {post.category}
                                        </Badge>
                                        <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                                            <Clock className="h-3.5 w-3.5 text-[#00B8F8]" />
                                            {post.reading_time_minutes} min read
                                        </span>
                                    </div>

                                    <h2 className="mt-4 text-lg font-bold text-white transition-colors group-hover:text-[#00B8F8] sm:text-xl">
                                        <Link href={`/blog/${post.slug}`}>
                                            {post.title}
                                        </Link>
                                    </h2>

                                    <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-400">
                                        {post.excerpt}
                                    </p>

                                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-400">
                                        <span>{post.author_name}</span>
                                        <Link
                                            href={`/blog/${post.slug}`}
                                            className="inline-flex items-center gap-1 font-semibold text-[#00B8F8] hover:underline"
                                        >
                                            Read Article
                                            <ArrowRight className="h-3.5 w-3.5" />
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="mt-10 rounded-2xl border border-white/10 bg-[#0e101c] p-12 text-center">
                            <BookOpen className="mx-auto h-8 w-8 text-[#00B8F8]" />
                            <h2 className="mt-3 text-lg font-bold text-white">
                                No matching articles found
                            </h2>
                            <p className="mt-1 text-sm text-slate-400">
                                Try adjusting your search or category filter.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
