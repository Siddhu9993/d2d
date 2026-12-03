import { Link, router, usePage } from '@inertiajs/react';
import { Edit, Eye, EyeOff, Plus, Search, Star, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { AdminPagination } from '@/components/admin/AdminPagination';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { AdminLayout } from '@/layouts/AdminLayout';
import type { PaginatedData, YoutubeVideo } from '@/types/dream2dev';

type AdminVideosIndexProps = {
    videos: PaginatedData<YoutubeVideo>;
    filters: {
        search: string;
        category: string;
        visible: string;
    };
    categories: string[];
    counts: {
        total: number;
        visible: number;
        featured: number;
    };
};

export default function AdminVideosIndexPage({
    videos,
    filters,
    categories,
    counts,
}: AdminVideosIndexProps) {
    const { flash } = usePage().props;

    const [search, setSearch] = useState(filters.search);
    const [category, setCategory] = useState(filters.category);
    const [visible, setVisible] = useState(filters.visible);

    const buildQuery = (overrides: Record<string, unknown> = {}) => {
        const next = {
            search,
            category,
            visible,
            ...overrides,
        };

        return Object.fromEntries(
            Object.entries(next).filter(([, v]) => v !== '' && v !== null),
        );
    };

    const handleFilter = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        router.get('/admin/videos', buildQuery(), {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleReset = () => {
        setSearch('');
        setCategory('');
        setVisible('');
        router.get('/admin/videos', {}, { preserveState: true });
    };

    const handleDelete = (video: YoutubeVideo) => {
        if (
            typeof window !== 'undefined' &&
            !window.confirm(`Remove "${video.title}" from the video library?`)
        ) {
            return;
        }

        router.delete(`/admin/videos/${video.id}`, { preserveScroll: true });
    };

    return (
        <AdminLayout
            title="YouTube Videos"
            heading="YouTube Video Library"
            description="Manage validated YouTube videos, featured items, visibility, and display order"
        >
            <div className="space-y-6">
                {flash?.status && (
                    <Alert className="border-[#00B8F8]/35 bg-[#0070F8]/15 text-slate-100">
                        <AlertDescription>{flash.status}</AlertDescription>
                    </Alert>
                )}

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex flex-wrap gap-2 text-xs">
                        <Badge className="border-[#00B8F8]/30 bg-[#151729] text-slate-200">
                            Total: {counts.total}
                        </Badge>
                        <Badge className="border-emerald-400/30 bg-emerald-500/15 text-emerald-200">
                            Visible: {counts.visible}
                        </Badge>
                        <Badge className="border-[#00B8F8]/35 bg-[#0070F8]/20 text-[#00B8F8]">
                            Featured: {counts.featured}
                        </Badge>
                    </div>

                    <Button
                        asChild
                        className="bg-gradient-to-r from-[#00B8F8] to-[#0070F8] text-white"
                    >
                        <Link href="/admin/videos/create">
                            <Plus className="mr-1.5 h-4 w-4" />
                            Add Video
                        </Link>
                    </Button>
                </div>

                <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                    <CardContent className="pt-6">
                        <form
                            onSubmit={handleFilter}
                            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
                        >
                            <div className="relative">
                                <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                                <Input
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search title or YouTube ID..."
                                    className="h-9 border-[#00B8F8]/20 bg-[#0D0D1B] pl-8 text-xs text-white"
                                />
                            </div>

                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                aria-label="Filter by category"
                                className="h-9 rounded-md border border-[#00B8F8]/20 bg-[#0D0D1B] px-2.5 text-xs text-white"
                            >
                                <option value="">All categories</option>
                                {categories.map((cat) => (
                                    <option key={cat} value={cat}>
                                        {cat}
                                    </option>
                                ))}
                            </select>

                            <select
                                value={visible}
                                onChange={(e) => setVisible(e.target.value)}
                                aria-label="Filter by visibility"
                                className="h-9 rounded-md border border-[#00B8F8]/20 bg-[#0D0D1B] px-2.5 text-xs text-white"
                            >
                                <option value="">All states</option>
                                <option value="true">Visible</option>
                                <option value="false">Hidden</option>
                            </select>

                            <div className="flex items-center gap-2">
                                <Button
                                    type="submit"
                                    size="sm"
                                    className="h-9 flex-1 bg-[#0070F8] text-xs text-white"
                                >
                                    Filter
                                </Button>
                                {(filters.search ||
                                    filters.category ||
                                    filters.visible) && (
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        onClick={handleReset}
                                        className="h-9 border-[#00B8F8]/20 bg-[#0D0D1B] text-xs text-slate-300"
                                    >
                                        Reset
                                    </Button>
                                )}
                            </div>
                        </form>
                    </CardContent>
                </Card>

                <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                    <CardContent className="p-0 sm:p-6">
                        {videos.data.length === 0 ? (
                            <div className="p-8 text-center text-sm text-slate-400">
                                No videos matched the current filters.
                            </div>
                        ) : (
                            <>
                                <div className="overflow-x-auto">
                                    <table className="w-full min-w-[740px] text-left text-xs">
                                        <thead className="border-b border-[#00B8F8]/15 text-[11px] text-slate-400 uppercase">
                                            <tr>
                                                <th className="px-4 py-3 font-medium">
                                                    Order
                                                </th>
                                                <th className="px-4 py-3 font-medium">
                                                    Video
                                                </th>
                                                <th className="px-4 py-3 font-medium">
                                                    Category
                                                </th>
                                                <th className="px-4 py-3 font-medium">
                                                    Status
                                                </th>
                                                <th className="px-4 py-3 text-right font-medium">
                                                    Actions
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-[#00B8F8]/10">
                                            {videos.data.map((video) => (
                                                <tr
                                                    key={video.id}
                                                    className="transition-colors hover:bg-[#1D2340]/40"
                                                >
                                                    <td className="px-4 py-3 font-mono text-slate-400">
                                                        #{video.sort_order}
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <div className="flex items-center gap-3">
                                                            {video.thumbnail_url && (
                                                                <img
                                                                    src={
                                                                        video.thumbnail_url
                                                                    }
                                                                    alt={
                                                                        video.title
                                                                    }
                                                                    className="h-10 w-16 shrink-0 rounded-md object-cover"
                                                                />
                                                            )}
                                                            <div className="min-w-0">
                                                                <div className="truncate font-semibold text-white">
                                                                    {
                                                                        video.title
                                                                    }
                                                                </div>
                                                                <div className="font-mono text-[11px] text-slate-400">
                                                                    ID:{' '}
                                                                    {
                                                                        video.youtube_id
                                                                    }
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3 text-slate-300">
                                                        {video.category}
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <div className="flex flex-wrap gap-1.5">
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    router.patch(
                                                                        `/admin/videos/${video.id}/visibility`,
                                                                        {},
                                                                        {
                                                                            preserveScroll: true,
                                                                        },
                                                                    )
                                                                }
                                                                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                                                                    video.is_visible
                                                                        ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200'
                                                                        : 'border-slate-600 bg-[#0D0D1B] text-slate-400'
                                                                }`}
                                                            >
                                                                {video.is_visible ? (
                                                                    <Eye className="h-3 w-3" />
                                                                ) : (
                                                                    <EyeOff className="h-3 w-3" />
                                                                )}
                                                                {video.is_visible
                                                                    ? 'Visible'
                                                                    : 'Hidden'}
                                                            </button>

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    router.patch(
                                                                        `/admin/videos/${video.id}/featured`,
                                                                        {},
                                                                        {
                                                                            preserveScroll: true,
                                                                        },
                                                                    )
                                                                }
                                                                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                                                                    video.is_featured
                                                                        ? 'border-[#00B8F8]/40 bg-[#0070F8]/20 text-[#00B8F8]'
                                                                        : 'border-slate-700 bg-[#0D0D1B] text-slate-500'
                                                                }`}
                                                            >
                                                                <Star className="h-3 w-3" />
                                                                {video.is_featured
                                                                    ? 'Featured'
                                                                    : 'Standard'}
                                                            </button>
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3 text-right">
                                                        <div className="inline-flex items-center gap-1.5">
                                                            <Button
                                                                asChild
                                                                size="sm"
                                                                variant="outline"
                                                                className="h-8 border-[#00B8F8]/25 bg-[#0D0D1B] text-xs text-white hover:bg-[#1D2340]"
                                                            >
                                                                <Link
                                                                    href={`/admin/videos/${video.id}/edit`}
                                                                >
                                                                    <Edit className="mr-1 h-3.5 w-3.5 text-[#00B8F8]" />
                                                                    Edit
                                                                </Link>
                                                            </Button>
                                                            <Button
                                                                type="button"
                                                                size="sm"
                                                                variant="outline"
                                                                onClick={() =>
                                                                    handleDelete(
                                                                        video,
                                                                    )
                                                                }
                                                                aria-label={`Delete ${video.title}`}
                                                                className="h-8 border-red-500/30 bg-[#0D0D1B] text-xs text-red-300 hover:bg-red-500/15"
                                                            >
                                                                <Trash2 className="h-3.5 w-3.5" />
                                                            </Button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                <div className="px-4 pb-4 sm:px-0 sm:pb-0">
                                    <AdminPagination
                                        meta={videos.meta}
                                        onPageChange={(page) =>
                                            router.get(
                                                '/admin/videos',
                                                buildQuery({ page }),
                                                {
                                                    preserveState: true,
                                                    preserveScroll: true,
                                                },
                                            )
                                        }
                                    />
                                </div>
                            </>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
}
