import { Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Loader2, Save } from 'lucide-react';
import { type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { AdminLayout } from '@/layouts/AdminLayout';
import type { BlogPost } from '@/types';

type Props = {
    post: BlogPost | null;
};

export default function AdminBlogFormPage({ post }: Props) {
    const isEditing = post !== null;

    const form = useForm({
        title: post?.title ?? '',
        slug: post?.slug ?? '',
        excerpt: post?.excerpt ?? '',
        content: post?.content ?? '',
        category: post?.category ?? 'Programming',
        tags_text: (post?.tags ?? []).join(', '),
        featured_image_url: post?.featured_image_url ?? '',
        author_name: post?.author_name ?? 'Siddhesh Thorat',
        is_featured: post?.is_featured ?? false,
        is_published: post?.is_published ?? true,
        seo_title: post?.seo_title ?? '',
        seo_description: post?.seo_description ?? '',
    });

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const tags = form.data.tags_text
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean);

        form.transform((data) => ({
            ...data,
            tags,
        }));

        if (isEditing) {
            form.put(`/admin/blog/${post.id}`);
        } else {
            form.post('/admin/blog');
        }
    };

    return (
        <AdminLayout
            title={isEditing ? 'Edit Article' : 'New Article'}
            heading={isEditing ? 'Edit Blog Article' : 'Create Blog Article'}
            description="Write structured technical articles with SEO metadata."
        >
            <div className="mb-6">
                <Link
                    href="/admin/blog"
                    className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-[#00B8F8]"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Articles
                </Link>
            </div>

            <form
                onSubmit={handleSubmit}
                className="space-y-6 rounded-2xl border border-[#00B8F8]/20 bg-[#151729] p-6 sm:p-8"
            >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                        <Label>Title</Label>
                        <Input
                            value={form.data.title}
                            onChange={(e) =>
                                form.setData('title', e.target.value)
                            }
                            className="border-[#00B8F8]/20 bg-[#0D0D1B]"
                            required
                        />
                    </div>
                    <div className="space-y-1.5">
                        <Label>URL Slug (Optional)</Label>
                        <Input
                            value={form.data.slug}
                            onChange={(e) =>
                                form.setData('slug', e.target.value)
                            }
                            placeholder="auto-generated-from-title"
                            className="border-[#00B8F8]/20 bg-[#0D0D1B]"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div className="space-y-1.5">
                        <Label>Category</Label>
                        <Input
                            value={form.data.category}
                            onChange={(e) =>
                                form.setData('category', e.target.value)
                            }
                            className="border-[#00B8F8]/20 bg-[#0D0D1B]"
                            required
                        />
                    </div>
                    <div className="space-y-1.5">
                        <Label>Author</Label>
                        <Input
                            value={form.data.author_name}
                            onChange={(e) =>
                                form.setData('author_name', e.target.value)
                            }
                            className="border-[#00B8F8]/20 bg-[#0D0D1B]"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <Label>Tags (Comma-separated)</Label>
                        <Input
                            value={form.data.tags_text}
                            onChange={(e) =>
                                form.setData('tags_text', e.target.value)
                            }
                            placeholder="Java, OOP, Memory"
                            className="border-[#00B8F8]/20 bg-[#0D0D1B]"
                        />
                    </div>
                </div>

                <div className="space-y-1.5">
                    <Label>Excerpt</Label>
                    <Textarea
                        rows={2}
                        value={form.data.excerpt}
                        onChange={(e) =>
                            form.setData('excerpt', e.target.value)
                        }
                        className="border-[#00B8F8]/20 bg-[#0D0D1B]"
                        required
                    />
                </div>

                <div className="space-y-1.5">
                    <Label>Article Content (Markdown headings supported)</Label>
                    <Textarea
                        rows={10}
                        value={form.data.content}
                        onChange={(e) =>
                            form.setData('content', e.target.value)
                        }
                        className="border-[#00B8F8]/20 bg-[#0D0D1B] font-mono text-sm"
                        required
                    />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                        <Label>SEO Title (Optional)</Label>
                        <Input
                            value={form.data.seo_title}
                            onChange={(e) =>
                                form.setData('seo_title', e.target.value)
                            }
                            className="border-[#00B8F8]/20 bg-[#0D0D1B]"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <Label>SEO Description (Optional)</Label>
                        <Input
                            value={form.data.seo_description}
                            onChange={(e) =>
                                form.setData('seo_description', e.target.value)
                            }
                            className="border-[#00B8F8]/20 bg-[#0D0D1B]"
                        />
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-6">
                    <label className="flex items-center gap-2 text-sm text-slate-200">
                        <Checkbox
                            checked={form.data.is_published}
                            onCheckedChange={(v) =>
                                form.setData('is_published', v === true)
                            }
                        />
                        Published
                    </label>
                    <label className="flex items-center gap-2 text-sm text-slate-200">
                        <Checkbox
                            checked={form.data.is_featured}
                            onCheckedChange={(v) =>
                                form.setData('is_featured', v === true)
                            }
                        />
                        Featured
                    </label>
                </div>

                <Button
                    type="submit"
                    disabled={form.processing}
                    className="d2d-gradient-bg border-0 px-6 font-semibold text-white"
                >
                    {form.processing ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Saving...
                        </>
                    ) : (
                        <>
                            <Save className="mr-2 h-4 w-4" />
                            {isEditing ? 'Update Article' : 'Publish Article'}
                        </>
                    )}
                </Button>
            </form>
        </AdminLayout>
    );
}
