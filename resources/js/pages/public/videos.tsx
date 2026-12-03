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
    const spotlightThumb = spotlight
        ? (spotlight.thumbnail_url ??
          getYoutubeThumbnailUrl(spotlight.youtube_url || spotlight.youtube_id))
        : null;

    return (
        <PublicLayout>
            <SeoHead
                title="Video Lectures & Tutorials"
                description="Watch Dream2Dev YouTube lectures, programming walkthroughs, and concept explanations."
                path="/videos"
            />

            <section className="bg-[#050609] pt-12 pb-20 sm:pt-18 sm:pb-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="Video Lectures"
                        title="Learn Through"
                        highlight="Video Tutorials"
                        description="Structured programming explanations, coding walkthroughs, and engineering sessions from the Dream2Dev YouTube channel."
                    />

                    {spotlight && (
                        <div className="d2d-glass-card mt-10 overflow-hidden rounded-2xl lg:grid lg:grid-cols-12">
                            <div className="relative aspect-video w-full bg-[#050609] lg:col-span-7">
                                {isSpotlightPlaying && spotlightEmbedUrl ? (
                                    <>
                                        {isIframeLoading && (
                                            <div className="absolute inset-0 flex items-center justify-center bg-[#050609] text-white">
                                                <Loader2 className="h-8 w-8 animate-spin text-[#00B8F8]" />
                                            </div>
                                        )}
                                        <iframe
                                            src={spotlightEmbedUrl}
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
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsIframeLoading(true);
                                            setIsSpotlightPlaying(true);
                                        }}
                                        aria-label={`Play ${spotlight.title}`}
                                        className="group relative h-full w-full text-left"
                                    >
                                        {spotlightThumb && (
                                            <img
                                                src={spotlightThumb}
                                                alt={spotlight.title}
                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        )}
                                        <div className="absolute inset-0 bg-[#050609]/40" />
                                        <span className="d2d-gradient-bg d2d-glow absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white transition-transform group-hover:scale-110">
                                            <Play className="ml-0.5 h-7 w-7 fill-current" />
                                        </span>
                                    </button>
                                )}
                            </div>

                            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                                <div>
                                    <Badge className="border border-[#00B8F8]/30 bg-[#00B8F8]/10 font-semibold text-[#00B8F8]">
                                        Featured • {spotlight.category}
                                    </Badge>
                                    <h2 className="mt-4 text-xl font-bold text-white sm:text-2xl">
                                        {spotlight.title}
                                    </h2>
                                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                                        {spotlight.description}
                                    </p>
                                </div>

                                <div className="mt-6 flex flex-wrap gap-3">
                                    <Button
                                        type="button"
                                        onClick={() => {
                                            setIsIframeLoading(true);
                                            setIsSpotlightPlaying(true);
                                        }}
                                        className="d2d-gradient-bg rounded-xl border-0 font-semibold text-white"
                                    >
                                        <Play className="mr-2 h-4 w-4 fill-current" />
                                        Watch Lecture
                                    </Button>
                                    <Button
                                        asChild
                                        variant="outline"
                                        className="rounded-xl border-white/15 bg-white/[0.04] text-white"
                                    >
                                        <a
                                            href={spotlight.youtube_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <Youtube className="mr-2 h-4 w-4 text-red-400" />
                                            Watch on YouTube
                                            <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                                        </a>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0e101c]/90 p-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="relative w-full sm:max-w-xs">
                            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <Input
                                type="search"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search video lectures..."
                                aria-label="Search video lectures"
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

                    <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {filteredVideos.map((video) => (
                            <VideoCard
                                key={video.id}
                                video={video}
                                onPlay={(selected) => {
                                    setSpotlight(selected);
                                    setIsSpotlightPlaying(false);
                                    setModalVideo(selected);
                                }}
                            />
                        ))}
                    </div>
                </div>
            </section>

            <VideoPlayerModal
                video={modalVideo}
                onOpenChange={(open) => !open && setModalVideo(null)}
            />
        </PublicLayout>
    );
}
