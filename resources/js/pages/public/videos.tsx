import { ExternalLink, Loader2, Play, Search, Youtube } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SectionHeading } from '@/components/public/SectionHeading';
import { SeoHead } from '@/components/public/SeoHead';
import { VideoCard } from '@/components/public/VideoCard';
import { VideoPlayerModal } from '@/components/public/VideoPlayerModal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PublicLayout } from '@/layouts/PublicLayout';
import { cn } from '@/lib/utils';
import { getYoutubeEmbedUrl, getYoutubeThumbnailUrl } from '@/lib/youtube';
import type { YoutubeVideo } from '@/types';

type VideosPageProps = {
    videos: YoutubeVideo[];
    featuredVideos: YoutubeVideo[];
    categories: string[];
};

export default function VideosPage({
    videos,
    featuredVideos,
    categories,
}: VideosPageProps) {
    const spotlightOptions =
        featuredVideos.length > 0 ? featuredVideos : videos.slice(0, 3);
    const [spotlight, setSpotlight] = useState<YoutubeVideo | null>(
        spotlightOptions[0] ?? null,
    );
    const [isSpotlightPlaying, setIsSpotlightPlaying] = useState(false);
    const [isIframeLoading, setIsIframeLoading] = useState(false);
    const [modalVideo, setModalVideo] = useState<YoutubeVideo | null>(null);
    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredVideos = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();

        return videos.filter((video) => {
            if (
                selectedCategory !== 'All' &&
                video.category !== selectedCategory
            ) {
                return false;
            }

            if (q === '') {
                return true;
            }

            return (
                video.title.toLowerCase().includes(q) ||
                video.description.toLowerCase().includes(q) ||
                video.category.toLowerCase().includes(q)
            );
        });
    }, [videos, selectedCategory, searchQuery]);

    const spotlightEmbedUrl = spotlight
        ? getYoutubeEmbedUrl(spotlight.youtube_url || spotlight.youtube_id)
        : null;
    const spotlightThumbnailUrl = spotlight
        ? (spotlight.thumbnail_url ??
          getYoutubeThumbnailUrl(spotlight.youtube_url || spotlight.youtube_id))
        : null;

    const startSpotlightPlayback = () => {
        setIsIframeLoading(true);
        setIsSpotlightPlaying(true);
    };

    return (
        <PublicLayout>
            <SeoHead
                title="Videos"
                description="Watch free coding lectures and practical engineering tutorials from Dream2Dev on YouTube."
                path="/videos"
            />

            <section className="pt-12 pb-10 sm:pt-20 sm:pb-12">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="Dream2Dev YouTube"
                        title="Educational Coding"
                        highlight="Video Library"
                        description="Watch structured programming tutorials and conceptual deep dives directly from our YouTube channel."
                    />

                    {/* Featured Spotlight Player */}
                    {spotlight && (
                        <div className="d2d-glow mt-10 overflow-hidden rounded-3xl border border-[#00B8F8]/30 bg-[#151729] sm:mt-12">
                            <div className="grid grid-cols-1 lg:grid-cols-12">
                                <div className="relative aspect-video min-w-0 bg-[#0D0D1B] lg:col-span-8">
                                    {spotlightEmbedUrl && isSpotlightPlaying ? (
                                        <>
                                            {isIframeLoading && (
                                                <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#0D0D1B]/90">
                                                    <div className="flex items-center gap-2.5 text-sm font-medium text-[#00B8F8]">
                                                        <Loader2 className="h-5 w-5 animate-spin" />
                                                        Loading lecture...
                                                    </div>
                                                </div>
                                            )}
                                            <iframe
                                                src={`${spotlightEmbedUrl}&autoplay=1`}
                                                title={spotlight.title}
                                                onLoad={() =>
                                                    setIsIframeLoading(false)
                                                }
                                                className="h-full w-full"
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                                referrerPolicy="strict-origin-when-cross-origin"
                                                allowFullScreen
                                            />
                                        </>
                                    ) : spotlightEmbedUrl &&
                                      spotlightThumbnailUrl ? (
                                        <button
                                            type="button"
                                            onClick={startSpotlightPlayback}
                                            aria-label={`Play featured video: ${spotlight.title}`}
                                            className="group relative h-full w-full overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00B8F8]"
                                        >
                                            <img
                                                src={spotlightThumbnailUrl}
                                                alt={spotlight.title}
                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D1B]/80 via-[#0D0D1B]/20 to-transparent" />
                                            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-4">
                                                <span className="d2d-gradient-bg d2d-glow flex h-14 w-14 items-center justify-center rounded-full text-white transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16">
                                                    <Play className="ml-0.5 h-6 w-6 fill-current sm:h-7 sm:w-7" />
                                                </span>
                                                <span className="rounded-full border border-[#00B8F8]/35 bg-[#0D0D1B]/85 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
                                                    Click to Play Lecture
                                                </span>
                                            </div>
                                        </button>
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-sm text-slate-400">
                                            Invalid YouTube URL
                                        </div>
                                    )}
                                </div>

                                <div className="flex min-w-0 flex-col justify-between p-5 sm:p-8 lg:col-span-4">
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <Badge className="d2d-gradient-bg border-0 text-white">
                                                Featured Lecture
                                            </Badge>
                                            <Badge
                                                variant="outline"
                                                className="border-[#00B8F8]/35 text-[#00B8F8]"
                                            >
                                                {spotlight.category}
                                            </Badge>
                                        </div>

                                        <h2 className="mt-4 text-lg leading-snug font-bold text-white sm:text-xl">
                                            {spotlight.title}
                                        </h2>
                                        <p className="mt-3 text-sm leading-relaxed text-slate-300">
                                            {spotlight.description}
                                        </p>
                                    </div>

                                    {spotlightOptions.length > 1 && (
                                        <div className="mt-6 border-t border-[#00B8F8]/15 pt-5">
                                            <p className="mb-3 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                                                Featured Queue
                                            </p>
                                            <div className="space-y-2">
                                                {spotlightOptions.map(
                                                    (item) => (
                                                        <button
                                                            key={item.id}
                                                            type="button"
                                                            onClick={() => {
                                                                setSpotlight(
                                                                    item,
                                                                );
                                                                setIsSpotlightPlaying(
                                                                    false,
                                                                );
                                                                setIsIframeLoading(
                                                                    false,
                                                                );
                                                            }}
                                                            className={cn(
                                                                'flex w-full min-w-0 items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs transition-colors',
                                                                spotlight.id ===
                                                                    item.id
                                                                    ? 'border-[#00B8F8]/60 bg-[#1D2340] font-semibold text-[#00B8F8]'
                                                                    : 'border-[#00B8F8]/15 bg-[#0D0D1B] text-slate-300 hover:border-[#00B8F8]/40 hover:text-white',
                                                            )}
                                                        >
                                                            <Play className="h-3.5 w-3.5 shrink-0 fill-current" />
                                                            <span className="min-w-0 truncate">
                                                                {item.title}
                                                            </span>
                                                        </button>
                                                    ),
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    <div className="mt-6">
                                        <Button
                                            asChild
                                            variant="outline"
                                            className="w-full border-[#00B8F8]/35 bg-[#0D0D1B] text-white hover:bg-[#1D2340] hover:text-[#00B8F8]"
                                        >
                                            <a
                                                href="https://www.youtube.com/@dream_2_dev"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <Youtube className="mr-2 h-4 w-4 text-[#00B8F8]" />
                                                Subscribe on YouTube
                                                <ExternalLink className="ml-2 h-3.5 w-3.5" />
                                            </a>
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Filter & Responsive Grid */}
            <section className="pb-20 sm:pb-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col gap-4 rounded-2xl border border-[#00B8F8]/20 bg-[#151729] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                        <div className="flex flex-wrap gap-2">
                            {['All', ...categories].map((category) => (
                                <button
                                    key={category}
                                    type="button"
                                    onClick={() =>
                                        setSelectedCategory(category)
                                    }
                                    className={cn(
                                        'rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
                                        selectedCategory === category
                                            ? 'd2d-gradient-bg text-white'
                                            : 'border border-[#00B8F8]/20 bg-[#0D0D1B] text-slate-300 hover:border-[#00B8F8]/50 hover:text-white',
                                    )}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>

                        <div className="relative w-full min-w-0 sm:w-72">
                            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <Input
                                type="search"
                                aria-label="Search videos"
                                placeholder="Search lectures..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="h-10 w-full border-[#00B8F8]/25 bg-[#0D0D1B] pl-10 text-white placeholder:text-slate-500"
                            />
                        </div>
                    </div>

                    {filteredVideos.length > 0 ? (
                        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {filteredVideos.map((video) => (
                                <VideoCard
                                    key={video.id}
                                    video={video}
                                    onPlay={setModalVideo}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="mt-8 rounded-2xl border border-[#00B8F8]/20 bg-[#151729] p-8 text-center sm:p-12">
                            <p className="text-lg font-semibold text-white">
                                No videos match your filter.
                            </p>
                            <p className="mt-2 text-sm text-slate-300">
                                Try another search term or switch back to all
                                video categories.
                            </p>
                            <Button
                                type="button"
                                onClick={() => {
                                    setSelectedCategory('All');
                                    setSearchQuery('');
                                }}
                                className="d2d-gradient-bg mt-5 border-0 text-white"
                            >
                                Reset Video Filters
                            </Button>
                        </div>
                    )}
                </div>
            </section>

            <VideoPlayerModal
                video={modalVideo}
                onOpenChange={(open) => {
                    if (!open) {
                        setModalVideo(null);
                    }
                }}
            />
        </PublicLayout>
    );
}
