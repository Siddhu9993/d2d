import { Link } from '@inertiajs/react';
import { ArrowLeft, ArrowRight, Clock, Share2, User } from 'lucide-react';
import { CourseCard } from '@/components/public/CourseCard';
import { SeoHead } from '@/components/public/SeoHead';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PublicLayout } from '@/layouts/PublicLayout';
import type { BlogPost, Course } from '@/types';

type BlogShowProps = {
    post: BlogPost;
    relatedPosts: BlogPost[];
    featuredCourses: Course[];
};

export default function BlogShowPage({
    post,
    relatedPosts,
    featuredCourses,
}: BlogShowProps) {
    const paragraphs = post.content
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean);

    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

    return (
        <PublicLayout>
            <SeoHead
                title={post.seo_title || post.title}
                description={post.seo_description || post.excerpt}
                imageUrl={post.featured_image_url}
                path={`/blog/${post.slug}`}
                type="article"
                jsonLd={{
                    '@context': 'https://schema.org',
                    '@type': 'Article',
                    headline: post.title,
                    description: post.excerpt,
                    author: {
                        '@type': 'Person',
                        name: post.author_name,
                    },
                    datePublished: post.published_at ?? undefined,
                }}
            />

            <article className="bg-[#050609] pt-10 pb-20 sm:pt-14 sm:pb-24">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-[#00B8F8]"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Blog
                    </Link>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                        <Badge className="border border-[#00B8F8]/35 bg-[#00B8F8]/10 text-[#00B8F8]">
                            {post.category}
                        </Badge>
                        <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                            <User className="h-3.5 w-3.5 text-[#00B8F8]" />
                            {post.author_name}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                            <Clock className="h-3.5 w-3.5 text-[#00B8F8]" />
                            {post.reading_time_minutes} min read
                        </span>
                    </div>

                    <h1 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
                        {post.title}
                    </h1>

                    <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                        {post.excerpt}
                    </p>

                    {post.featured_image_url && (
                        <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
                            <img
                                src={post.featured_image_url}
                                alt={post.title}
                                className="h-auto w-full object-cover"
                            />
                        </div>
                    )}

                    <div className="mt-10 space-y-5 rounded-2xl border border-white/10 bg-[#0e101c]/90 p-6 sm:p-10">
                        {paragraphs.map((block, idx) => {
                            if (block.startsWith('## ')) {
                                return (
                                    <h2
                                        key={idx}
                                        className="pt-2 text-xl font-bold text-white sm:text-2xl"
                                    >
                                        {block.replace(/^##\s+/, '')}
                                    </h2>
                                );
                            }
                            if (block.startsWith('### ')) {
                                return (
                                    <h3
                                        key={idx}
                                        className="pt-1 text-lg font-bold text-[#00B8F8]"
                                    >
                                        {block.replace(/^###\s+/, '')}
                                    </h3>
                                );
                            }

                            return (
                                <p
                                    key={idx}
                                    className="text-sm leading-relaxed whitespace-pre-line text-slate-300 sm:text-base"
                                >
                                    {block}
                                </p>
                            );
                        })}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0e101c] p-5">
                        <div className="flex flex-wrap gap-2">
                            {post.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-300"
                                >
                                    #{tag}
                                </span>
                            ))}
                        </div>
                        {shareUrl && (
                            <a
                                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00B8F8] hover:underline"
                            >
                                <Share2 className="h-3.5 w-3.5" />
                                Share Article
                            </a>
                        )}
                    </div>
                </div>

                {relatedPosts.length > 0 && (
                    <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
                        <h2 className="text-2xl font-bold text-white">
                            Related Articles
                        </h2>
                        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                            {relatedPosts.map((rel) => (
                                <Link
                                    key={rel.id}
                                    href={`/blog/${rel.slug}`}
                                    className="d2d-glass-card rounded-2xl p-5"
                                >
                                    <p className="text-xs font-semibold text-[#00B8F8]">
                                        {rel.category}
                                    </p>
                                    <h3 className="mt-2 font-bold text-white">
                                        {rel.title}
                                    </h3>
                                    <p className="mt-2 line-clamp-2 text-xs text-slate-400">
                                        {rel.excerpt}
                                    </p>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}

                {featuredCourses.length > 0 && (
                    <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between gap-4">
                            <h2 className="text-2xl font-bold text-white">
                                Recommended Learning Tracks
                            </h2>
                            <Button
                                asChild
                                variant="outline"
                                className="rounded-full border-white/15 bg-white/[0.04] text-white"
                            >
                                <Link href="/courses">
                                    All Courses
                                    <ArrowRight className="ml-1.5 h-4 w-4" />
                                </Link>
                            </Button>
                        </div>
                        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                            {featuredCourses.map((course) => (
                                <CourseCard key={course.id} course={course} />
                            ))}
                        </div>
                    </div>
                )}
            </article>
        </PublicLayout>
    );
}
