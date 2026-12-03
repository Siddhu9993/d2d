<?php

declare(strict_types=1);

namespace App\Repositories\MongoDB;

use App\Models\YoutubeVideo;
use App\Repositories\Contracts\YoutubeVideoRepositoryInterface;
use App\Repositories\MongoDB\Concerns\ValidatesObjectId;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;

class MongoYoutubeVideoRepository implements YoutubeVideoRepositoryInterface
{
    use ValidatesObjectId;

    public function getVisible(): Collection
    {
        return YoutubeVideo::query()
            ->where('is_visible', true)
            ->orderBy('sort_order')
            ->orderBy('title')
            ->get();
    }

    public function getFeaturedVisible(): Collection
    {
        return YoutubeVideo::query()
            ->where('is_visible', true)
            ->where('is_featured', true)
            ->orderBy('sort_order')
            ->orderBy('title')
            ->get();
    }

    public function allOrdered(): Collection
    {
        return YoutubeVideo::query()
            ->orderBy('sort_order')
            ->orderBy('title')
            ->get();
    }

    public function paginateForAdmin(array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        $query = YoutubeVideo::query();

        if (! empty($filters['category']) && is_string($filters['category'])) {
            $query->where('category', $filters['category']);
        }

        if (isset($filters['is_visible']) && $filters['is_visible'] !== '') {
            $query->where('is_visible', filter_var($filters['is_visible'], FILTER_VALIDATE_BOOLEAN));
        }

        if (! empty($filters['search']) && is_string($filters['search'])) {
            $term = preg_quote(trim($filters['search']), '/');
            $query->where(function ($sub) use ($term): void {
                $sub->where('title', 'regex', "/{$term}/i")
                    ->orWhere('youtube_id', 'regex', "/{$term}/i")
                    ->orWhere('category', 'regex', "/{$term}/i");
            });
        }

        return $query->orderBy('sort_order')->orderBy('title')->paginate($perPage);
    }

    public function youtubeIdExists(string $youtubeId, ?string $ignoreId = null): bool
    {
        $query = YoutubeVideo::query()->where('youtube_id', $youtubeId);

        if ($ignoreId !== null && $this->isValidObjectId($ignoreId)) {
            $query->where('_id', '!=', $ignoreId);
        }

        return $query->exists();
    }

    public function countsForDashboard(): array
    {
        return [
            'total' => YoutubeVideo::query()->count(),
            'visible' => YoutubeVideo::query()->where('is_visible', true)->count(),
            'featured' => YoutubeVideo::query()->where('is_visible', true)->where('is_featured', true)->count(),
        ];
    }

    public function findById(string $id): ?YoutubeVideo
    {
        if (! $this->isValidObjectId($id)) {
            return null;
        }

        return YoutubeVideo::query()->find($id);
    }

    public function create(array $data): YoutubeVideo
    {
        return YoutubeVideo::query()->create($data);
    }

    public function update(YoutubeVideo $video, array $data): YoutubeVideo
    {
        $video->fill($data);
        $video->save();

        return $video;
    }

    public function delete(YoutubeVideo $video): bool
    {
        return (bool) $video->delete();
    }
}
