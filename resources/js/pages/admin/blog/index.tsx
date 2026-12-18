import { Link, router } from '@inertiajs/react';
import { Edit, Plus, Trash2 } from 'lucide-react';
import { AdminPagination } from '@/components/admin/AdminPagination';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AdminLayout } from '@/layouts/AdminLayout';
import type { BlogPost, PaginatedData } from '@/types';

type Props = {
    posts: PaginatedData<BlogPost>;
};

export default function AdminBlogIndexPage({ posts }: Props) {
    const handleDelete = (post: BlogPost) => {
        if (!window.confirm(`Delete article "${post.title}"?`)) {
            return;
        }
        router.delete(`/admin/blog/${post.id}`);
    };

    return (
        <AdminLayout
            title="Technical Blog"
            heading="Blog Articles"
            description="Create, edit, and publish programming tutorials and engineering articles."
        >
            <div className="mb-6 flex items-center justify-between gap-4">
                <p className="text-sm text-slate-400">
                    Total Articles: {posts.meta.total}
                </p>
                <Button asChild className="d2d-gradient-bg border-0 text-white">
                    <Link href="/admin/blog/create">
                        <Plus className="mr-2 h-4 w-4" />
                        New Article
                    </Link>
                </Button>
            </div>

            <div className="space-y-4">
                {posts.data.map((post) => (
                    <div
                        key={post.id}
                        className="flex flex-col justify-between gap-4 rounded-2xl border border-[#00B8F8]/20 bg-[#151729] p-5 sm:flex-row sm:items-center"
                    >
                        <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                                <Badge className="bg-[#0070F8]/20 text-[#00B8F8]">
                                    {post.category}
                                </Badge>
                                <Badge
                                    variant="outline"
                                    className="border-[#00B8F8]/30 text-slate-300"
                                >
                                    {post.is_published ? 'Published' : 'Draft'}
                                </Badge>
                                <span className="text-xs text-slate-400">
                                    {post.reading_time_minutes} min read
                                </span>
                            </div>
                            <h3 className="mt-2 font-bold text-white">
                                {post.title}
                            </h3>
                            <p className="mt-1 line-clamp-2 text-sm text-slate-400">
                                {post.excerpt}
                            </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                            <Button
                                asChild
                                variant="outline"
                                size="sm"
                                className="border-[#00B8F8]/30 bg-[#0D0D1B] text-white"
                            >
                                <Link href={`/admin/blog/${post.id}/edit`}>
                                    <Edit className="mr-1.5 h-3.5 w-3.5" />
                                    Edit
                                </Link>
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                onClick={() => handleDelete(post)}
                                className="border-red-500/30 bg-[#0D0D1B] text-red-400 hover:bg-red-950/30"
                            >
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-6">
                <AdminPagination
                    meta={posts.meta}
                    onPageChange={(page) =>
                        router.get(
                            '/admin/blog',
                            { page },
                            { preserveState: true, preserveScroll: true },
                        )
                    }
                />
            </div>
        </AdminLayout>
    );
}
