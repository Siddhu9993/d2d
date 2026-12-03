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
            <DialogContent className="max-w-4xl border-[#00B8F8]/30 bg-[#151729] p-0 text-white sm:max-w-4xl">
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
                                <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-slate-400">
                                    <VideoOff className="h-10 w-10 text-[#00B8F8]" />
                                    <p className="text-sm">
                                        Unable to embed this YouTube video URL.
                                    </p>
                                </div>
                            )}
                        </div>
                        <DialogHeader className="p-6 pt-4 text-left">
                            <DialogTitle className="text-lg font-bold text-white">
                                {video.title}
                            </DialogTitle>
                            <DialogDescription className="mt-1.5 text-sm leading-relaxed text-slate-300">
                                {video.description}
                            </DialogDescription>
                            <div className="pt-3">
                                <a
                                    href={video.youtube_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00B8F8] hover:underline"
                                >
                                    Open on YouTube
                                    <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                            </div>
                        </DialogHeader>
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}
