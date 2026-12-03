import { ExternalLink, Play, VideoOff } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { getYoutubeThumbnailUrl, isValidYoutubeUrl } from '@/lib/youtube';
import { cn } from '@/lib/utils';
import type { YoutubeVideo } from '@/types';

type VideoCardProps = {
    video: YoutubeVideo;
    onPlay: (video: YoutubeVideo) => void;
    className?: string;
};

export function VideoCard({ video, onPlay, className }: VideoCardProps) {
    const valid = isValidYoutubeUrl(video.youtube_url || video.youtube_id);
    const thumbnail =
        video.thumbnail_url ??
        getYoutubeThumbnailUrl(video.youtube_url || video.youtube_id);

    return (
        <article
            className={cn(
                'd2d-light-card group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl',
                className,
            )}
        >
            <button
                type="button"
                disabled={!valid}
                onClick={() => valid && onPlay(video)}
                aria-label={`Play video: ${video.title}`}
                className="relative aspect-video w-full overflow-hidden border-b border-[#E5EAF2] bg-[#0D0D1B] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0070F8] disabled:cursor-not-allowed"
            >
                {valid && thumbnail ? (
                    <>
                        <img
                            src={thumbnail}
                            alt={video.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D1B]/65 via-[#0D0D1B]/15 to-transparent" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="d2d-gradient-bg flex h-13 w-13 items-center justify-center rounded-full text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                                <Play className="ml-0.5 h-5 w-5 fill-current" />
                            </span>
                        </div>
                    </>
                ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F5F7FC] text-[#64748B]">
                        <VideoOff className="h-8 w-8 text-[#0070F8]/70" />
                        <span className="text-xs">Invalid YouTube URL</span>
                    </div>
                )}

                <div className="absolute top-3 left-3 flex items-center gap-2">
                    <Badge className="border border-white/40 bg-white/95 font-medium text-[#111827] shadow-sm backdrop-blur-sm">
                        {video.category}
                    </Badge>
                    {video.is_featured && (
                        <Badge className="d2d-gradient-bg border-0 text-white shadow-sm">
                            Featured
                        </Badge>
                    )}
                </div>
            </button>

            <div className="flex flex-1 flex-col p-5">
                <h3 className="line-clamp-2 text-base leading-snug font-bold text-[#111827] transition-colors group-hover:text-[#0070F8]">
                    {video.title}
                </h3>
                <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[#64748B]">
                    {video.description}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-[#E5EAF2] pt-3.5 text-xs">
                    <button
                        type="button"
                        disabled={!valid}
                        onClick={() => valid && onPlay(video)}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#0070F8] transition-colors hover:text-[#111827] disabled:opacity-50"
                    >
                        <Play className="h-3.5 w-3.5 fill-current" />
                        Watch Lecture
                    </button>
                    {valid && (
                        <a
                            href={video.youtube_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[#64748B] transition-colors hover:text-[#0070F8]"
                        >
                            Watch on YouTube
                            <ExternalLink className="h-3 w-3" />
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}
