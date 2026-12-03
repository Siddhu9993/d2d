import { ExternalLink, VideoOff } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { getYoutubeEmbedUrl } from '@/lib/youtube';
import type { YoutubeVideo } from '@/types';

type VideoPlayerModalProps = {
    video: YoutubeVideo | null;
    onOpenChange: (open: boolean) => void;
};

export function VideoPlayerModal({
    video,
    onOpenChange,
}: VideoPlayerModalProps) {
    const embedUrl = video
        ? getYoutubeEmbedUrl(video.youtube_url || video.youtube_id)
        : null;

    return (
        <Dialog open={video !== null} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-4xl border-[#E5EAF2] bg-white p-0 text-[#111827] sm:max-w-4xl">
                {video && (
                    <>
                        <div className="aspect-video w-full overflow-hidden rounded-t-lg bg-[#0D0D1B]">
                            {embedUrl ? (
                                <iframe
                                    src={embedUrl}
                                    title={video.title}
                                    className="h-full w-full"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                />
                            ) : (
                                <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-slate-300">
                                    <VideoOff className="h-10 w-10 text-[#00B8F8]" />
                                    <p className="text-sm">
                                        This video does not have a valid YouTube
                                        embed URL.
                                    </p>
                                </div>
                            )}
                        </div>
                        <DialogHeader className="p-6 pt-4">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <span className="inline-flex items-center rounded-full border border-[#0070F8]/20 bg-[#EAF4FF] px-3 py-1 text-xs font-semibold text-[#0070F8]">
                                    {video.category}
                                </span>
                                <a
                                    href={video.youtube_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0070F8] hover:underline"
                                >
                                    Watch on YouTube
                                    <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                            </div>
                            <DialogTitle className="mt-2 text-left text-xl font-bold text-[#111827]">
                                {video.title}
                            </DialogTitle>
                            <DialogDescription className="text-left text-sm leading-relaxed text-[#64748B]">
                                {video.description}
                            </DialogDescription>
                        </DialogHeader>
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}
