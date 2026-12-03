import { Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { AdminLayout } from '@/layouts/AdminLayout';
import type { YoutubeVideo } from '@/types/dream2dev';

type VideoFormProps = {
    video: YoutubeVideo | null;
    nextSortOrder: number;
};

export default function AdminVideoFormPage({
    video,
    nextSortOrder,
}: VideoFormProps) {
    const isEditing = video !== null;

    const { data, setData, post, put, processing, errors } = useForm({
        title: video?.title ?? '',
        description: video?.description ?? '',
        youtube_url: video?.youtube_url ?? '',
        category: video?.category ?? '',
        thumbnail_url: video?.thumbnail_url ?? '',
        is_featured: video?.is_featured ?? false,
        is_visible: video?.is_visible ?? true,
        sort_order: video?.sort_order ?? nextSortOrder,
    });

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (isEditing) {
            put(`/admin/videos/${video.id}`);
        } else {
            post('/admin/videos');
        }
    };

    return (
        <AdminLayout
            title={isEditing ? `Edit ${video.title}` : 'Add YouTube Video'}
            heading={
                isEditing ? `Edit Video: ${video.title}` : 'Add YouTube Video'
            }
            description="Only validated YouTube URLs are accepted; embed URLs use youtube-nocookie.com"
        >
            <div className="space-y-6">
                <Link
                    href="/admin/videos"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#00B8F8] hover:underline"
                >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back to Videos
                </Link>

                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                    <Card className="border-[#00B8F8]/20 bg-[#151729] text-white">
                        <CardHeader>
                            <CardTitle className="text-base text-white">
                                Video Metadata
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-1.5 sm:col-span-2">
                                <Label htmlFor="video-title">Title</Label>
                                <Input
                                    id="video-title"
                                    value={data.title}
                                    onChange={(e) =>
                                        setData('title', e.target.value)
                                    }
                                    aria-invalid={Boolean(errors.title)}
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                                {errors.title && (
                                    <p className="text-xs text-red-400">
                                        {errors.title}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5 sm:col-span-2">
                                <Label htmlFor="video-url">YouTube URL</Label>
                                <Input
                                    id="video-url"
                                    value={data.youtube_url}
                                    onChange={(e) =>
                                        setData('youtube_url', e.target.value)
                                    }
                                    placeholder="https://www.youtube.com/watch?v=..."
                                    aria-invalid={Boolean(errors.youtube_url)}
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                                {errors.youtube_url && (
                                    <p className="text-xs text-red-400">
                                        {errors.youtube_url}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="video-category">Category</Label>
                                <Input
                                    id="video-category"
                                    value={data.category}
                                    onChange={(e) =>
                                        setData('category', e.target.value)
                                    }
                                    placeholder="e.g. Java, Flutter, C Programming"
                                    aria-invalid={Boolean(errors.category)}
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                                {errors.category && (
                                    <p className="text-xs text-red-400">
                                        {errors.category}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="video-order">
                                    Display Order
                                </Label>
                                <Input
                                    id="video-order"
                                    type="number"
                                    min={0}
                                    max={9999}
                                    value={data.sort_order}
                                    onChange={(e) =>
                                        setData(
                                            'sort_order',
                                            Number(e.target.value) || 0,
                                        )
                                    }
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                                {errors.sort_order && (
                                    <p className="text-xs text-red-400">
                                        {errors.sort_order}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5 sm:col-span-2">
                                <Label htmlFor="video-description">
                                    Description
                                </Label>
                                <Textarea
                                    id="video-description"
                                    rows={4}
                                    value={data.description}
                                    onChange={(e) =>
                                        setData('description', e.target.value)
                                    }
                                    aria-invalid={Boolean(errors.description)}
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                                {errors.description && (
                                    <p className="text-xs text-red-400">
                                        {errors.description}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5 sm:col-span-2">
                                <Label htmlFor="video-thumb">
                                    Custom Thumbnail URL (optional — defaults to
                                    YouTube thumbnail)
                                </Label>
                                <Input
                                    id="video-thumb"
                                    value={data.thumbnail_url}
                                    onChange={(e) =>
                                        setData('thumbnail_url', e.target.value)
                                    }
                                    placeholder="Leave blank to auto-derive from YouTube ID"
                                    className="border-[#00B8F8]/25 bg-[#0D0D1B] text-white"
                                />
                            </div>

                            <div className="flex flex-wrap gap-6 pt-2 sm:col-span-2">
                                <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-slate-200">
                                    <Checkbox
                                        checked={data.is_visible}
                                        onCheckedChange={(checked) =>
                                            setData(
                                                'is_visible',
                                                checked === true,
                                            )
                                        }
                                    />
                                    <span>Visible on public video gallery</span>
                                </label>

                                <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-slate-200">
                                    <Checkbox
                                        checked={data.is_featured}
                                        onCheckedChange={(checked) =>
                                            setData(
                                                'is_featured',
                                                checked === true,
                                            )
                                        }
                                    />
                                    <span>Featured on homepage</span>
                                </label>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end gap-3">
                        <Button
                            asChild
                            type="button"
                            variant="outline"
                            className="border-[#00B8F8]/25 bg-[#151729] text-slate-200"
                        >
                            <Link href="/admin/videos">Cancel</Link>
                        </Button>
                        <Button
                            type="submit"
                            disabled={processing}
                            className="bg-gradient-to-r from-[#00B8F8] to-[#0070F8] text-white"
                        >
                            <Save className="mr-1.5 h-4 w-4" />
                            {processing
                                ? 'Saving...'
                                : isEditing
                                  ? 'Save Video'
                                  : 'Add Video'}
                        </Button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
