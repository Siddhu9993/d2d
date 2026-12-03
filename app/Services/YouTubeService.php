<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\YoutubeVideo;
use App\Repositories\Contracts\YoutubeVideoRepositoryInterface;
use App\Support\SafeUrl;
use App\Support\YoutubeUrl;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\Cache;
use Illuminate\Validation\ValidationException;

class YouTubeService
{
    public const CACHE_KEY_VISIBLE = 'public:videos:visible';

    public const CACHE_KEY_FEATURED = 'public:videos:featured';

    public function __construct(
        private readonly YoutubeVideoRepositoryInterface $videos,
    ) {}

    /**
     * @return list<array<string, mixed>>
     */
    public function visibleVideos(): array
    {
        /** @var list<array<string, mixed>> */
        return Cache::remember(self::CACHE_KEY_VISIBLE, now()->addMinutes(15), function (): array {
            return array_values(
                $this->videos
                    ->getVisible()
                    ->filter(fn (YoutubeVideo $video): bool => YoutubeUrl::isValid($video->youtube_url ?: $video->youtube_id))
                    ->map(fn (YoutubeVideo $video): array => $this->serialize($video))
                    ->all(),
            );
        });
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function featuredVideos(): array
    {
        /** @var list<array<string, mixed>> */
        return Cache::remember(self::CACHE_KEY_FEATURED, now()->addMinutes(15), function (): array {
            return array_values(
                $this->videos
                    ->getFeaturedVisible()
                    ->filter(fn (YoutubeVideo $video): bool => YoutubeUrl::isValid($video->youtube_url ?: $video->youtube_id))
                    ->map(fn (YoutubeVideo $video): array => $this->serialize($video))
                    ->all(),
            );
        });
    }

    /**
     * @param  array<string, mixed>  $filters
     * @return LengthAwarePaginator<int, YoutubeVideo>
     */
    public function paginateForAdmin(array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        return $this->videos->paginateForAdmin($filters, $perPage);
    }

    public function findById(string $id): ?YoutubeVideo
    {
        return $this->videos->findById($id);
    }

    /**
     * @return array{total: int, visible: int, featured: int}
     */
    public function dashboardCounts(): array
    {
        return $this->videos->countsForDashboard();
    }

    public function forgetCache(): void
    {
        Cache::forget(self::CACHE_KEY_VISIBLE);
        Cache::forget(self::CACHE_KEY_FEATURED);
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function createVideo(array $data): YoutubeVideo
    {
        $url = isset($data['youtube_url']) && is_string($data['youtube_url']) ? trim($data['youtube_url']) : '';
        $youtubeId = YoutubeUrl::parseId($url);

        if ($youtubeId === null) {
            throw ValidationException::withMessages([
                'youtube_url' => 'Please provide a valid YouTube video URL.',
            ]);
        }

        if ($this->videos->youtubeIdExists($youtubeId)) {
            throw ValidationException::withMessages([
                'youtube_url' => 'This YouTube video already exists in the library.',
            ]);
        }

        $data['youtube_url'] = $url;
        $data['youtube_id'] = $youtubeId;
        $data['thumbnail_url'] = SafeUrl::sanitizeHttpUrl(
            isset($data['thumbnail_url']) && is_string($data['thumbnail_url']) ? $data['thumbnail_url'] : null,
        ) ?? YoutubeUrl::thumbnailUrl($url);

        return $this->videos->create($data);
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function updateVideo(YoutubeVideo $video, array $data): YoutubeVideo
    {
        if (isset($data['youtube_url']) && is_string($data['youtube_url'])) {
            $url = trim($data['youtube_url']);
            $youtubeId = YoutubeUrl::parseId($url);
            if ($youtubeId === null) {
                throw ValidationException::withMessages([
                    'youtube_url' => 'Please provide a valid YouTube video URL.',
                ]);
            }

            if ($this->videos->youtubeIdExists($youtubeId, (string) $video->id)) {
                throw ValidationException::withMessages([
                    'youtube_url' => 'Another entry in the library already uses this YouTube video.',
                ]);
            }
            $data['youtube_url'] = $url;
            $data['youtube_id'] = $youtubeId;
            $sanitizedThumb = isset($data['thumbnail_url']) && is_string($data['thumbnail_url'])
                ? SafeUrl::sanitizeHttpUrl($data['thumbnail_url'])
                : null;
            $data['thumbnail_url'] = $sanitizedThumb ?? YoutubeUrl::thumbnailUrl($url);
        } elseif (array_key_exists('thumbnail_url', $data)) {
            $data['thumbnail_url'] = SafeUrl::sanitizeHttpUrl(
                is_string($data['thumbnail_url']) ? $data['thumbnail_url'] : null,
            );
        }

        return $this->videos->update($video, $data);
    }

    public function deleteVideo(YoutubeVideo $video): bool
    {
        return $this->videos->delete($video);
    }

    /**
     * @return array<string, mixed>
     */
    public function serialize(YoutubeVideo $video): array
    {
        $youtubeId = YoutubeUrl::parseId($video->youtube_url ?: $video->youtube_id) ?? $video->youtube_id;

        return [
            'id' => (string) $video->id,
            'title' => $video->title,
            'description' => $video->description,
            'youtube_url' => $video->youtube_url,
            'youtube_id' => $youtubeId,
            'thumbnail_url' => SafeUrl::sanitizeHttpUrl($video->thumbnail_url) ?? YoutubeUrl::thumbnailUrl($youtubeId),
            'category' => $video->category,
            'is_featured' => (bool) $video->is_featured,
            'is_visible' => (bool) $video->is_visible,
            'sort_order' => (int) $video->sort_order,
            'created_at' => $video->created_at?->toIso8601String(),
            'updated_at' => $video->updated_at?->toIso8601String(),
        ];
    }
}
