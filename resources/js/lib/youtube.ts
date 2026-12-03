const YOUTUBE_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;

const ALLOWED_YOUTUBE_HOSTS = new Set([
    'youtube.com',
    'www.youtube.com',
    'm.youtube.com',
    'youtu.be',
    'youtube-nocookie.com',
    'www.youtube-nocookie.com',
]);

export function extractYoutubeVideoId(input?: string | null): string | null {
    if (!input) {
        return null;
    }

    const trimmed = input.trim();
    if (!trimmed) {
        return null;
    }

    if (YOUTUBE_ID_REGEX.test(trimmed)) {
        return trimmed;
    }

    try {
        const url = new URL(trimmed);
        if (url.protocol !== 'http:' && url.protocol !== 'https:') {
            return null;
        }

        const host = url.hostname.toLowerCase();
        if (!ALLOWED_YOUTUBE_HOSTS.has(host)) {
            return null;
        }

        if (host === 'youtu.be') {
            const candidate =
                url.pathname.replace(/^\/+/, '').split('/')[0] ?? '';
            return YOUTUBE_ID_REGEX.test(candidate) ? candidate : null;
        }

        const queryId = url.searchParams.get('v');
        if (queryId && YOUTUBE_ID_REGEX.test(queryId)) {
            return queryId;
        }

        const segments = url.pathname.replace(/^\/+/, '').split('/');
        if (
            segments.length >= 2 &&
            ['embed', 'shorts', 'live', 'v'].includes(segments[0] ?? '')
        ) {
            const candidate = segments[1] ?? '';
            return YOUTUBE_ID_REGEX.test(candidate) ? candidate : null;
        }
    } catch {
        return null;
    }

    return null;
}

export function isValidYoutubeUrl(input?: string | null): boolean {
    return extractYoutubeVideoId(input) !== null;
}

export function getYoutubeEmbedUrl(input?: string | null): string | null {
    const id = extractYoutubeVideoId(input);
    return id
        ? `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`
        : null;
}

export function getYoutubeThumbnailUrl(
    input?: string | null,
    quality: 'hqdefault' | 'mqdefault' | 'maxresdefault' = 'hqdefault',
): string | null {
    const id = extractYoutubeVideoId(input);
    return id ? `https://i.ytimg.com/vi/${id}/${quality}.jpg` : null;
}
