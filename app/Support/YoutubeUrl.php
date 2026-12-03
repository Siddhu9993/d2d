<?php

namespace App\Support;

class YoutubeUrl
{
    private const ALLOWED_HOSTS = [
        'youtube.com',
        'www.youtube.com',
        'm.youtube.com',
        'youtu.be',
        'youtube-nocookie.com',
        'www.youtube-nocookie.com',
    ];

    private const ID_PATTERN = '/^[A-Za-z0-9_-]{11}$/';

    public static function parseId(?string $url): ?string
    {
        if ($url === null || trim($url) === '') {
            return null;
        }

        $trimmed = trim($url);

        if (preg_match(self::ID_PATTERN, $trimmed) === 1) {
            return $trimmed;
        }

        $parts = parse_url($trimmed);

        if (! is_array($parts) || ! isset($parts['host'])) {
            return null;
        }

        $scheme = strtolower($parts['scheme'] ?? 'https');
        if (! in_array($scheme, ['http', 'https'], true)) {
            return null;
        }

        $host = strtolower($parts['host']);
        if (! in_array($host, self::ALLOWED_HOSTS, true)) {
            return null;
        }

        $path = trim($parts['path'] ?? '', '/');

        if ($host === 'youtu.be') {
            $candidate = explode('/', $path)[0];

            return self::validateId($candidate);
        }

        if (isset($parts['query'])) {
            parse_str($parts['query'], $query);
            if (isset($query['v']) && is_string($query['v'])) {
                return self::validateId($query['v']);
            }
        }

        $segments = explode('/', $path);
        if (count($segments) >= 2 && in_array($segments[0], ['embed', 'shorts', 'live', 'v'], true)) {
            return self::validateId($segments[1]);
        }

        return null;
    }

    public static function isValid(?string $url): bool
    {
        return self::parseId($url) !== null;
    }

    public static function embedUrl(?string $url): ?string
    {
        $id = self::parseId($url);

        return $id !== null ? "https://www.youtube-nocookie.com/embed/{$id}" : null;
    }

    public static function thumbnailUrl(?string $url, string $quality = 'hqdefault'): ?string
    {
        $id = self::parseId($url);

        return $id !== null ? "https://i.ytimg.com/vi/{$id}/{$quality}.jpg" : null;
    }

    private static function validateId(string $candidate): ?string
    {
        return preg_match(self::ID_PATTERN, $candidate) === 1 ? $candidate : null;
    }
}
