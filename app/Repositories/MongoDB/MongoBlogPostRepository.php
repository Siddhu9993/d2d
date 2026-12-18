<?php

declare(strict_types=1);

namespace App\Repositories\MongoDB;

use App\Models\BlogPost;
use App\Repositories\Contracts\BlogPostRepositoryInterface;
use App\Repositories\MongoDB\Concerns\ValidatesObjectId;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;

class MongoBlogPostRepository implements BlogPostRepositoryInterface
{
    use ValidatesObjectId;

    public function getPublished(): Collection
    {
        return BlogPost::query()
            ->where('is_published', true)
            ->orderByDesc('published_at')
            ->orderByDesc('created_at')
            ->get();
    }

    public function findPublishedBySlug(string $slug): ?BlogPost
    {
        return BlogPost::query()
            ->where('slug', $slug)
            ->where('is_published', true)
            ->first();
    }

    public function getRelatedPublished(string $excludeSlug, string $category, int $limit = 3): Collection
    {
        $sameCategory = BlogPost::query()
            ->where('is_published', true)
            ->where('slug', '!=', $excludeSlug)
            ->where('category', $category)
            ->orderByDesc('published_at')
            ->limit($limit)
            ->get();

        if ($sameCategory->count() >= $limit) {
            return $sameCategory;
        }

        $existingSlugs = $sameCategory->pluck('slug')->push($excludeSlug)->all();

        $fallback = BlogPost::query()
            ->where('is_published', true)
            ->whereNotIn('slug', $existingSlugs)
            ->orderByDesc('published_at')
            ->limit($limit - $sameCategory->count())
            ->get();

        return $sameCategory->concat($fallback);
    }

    public function paginateForAdmin(array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        $query = BlogPost::query();

        if (isset($filters['search']) && is_string($filters['search']) && $filters['search'] !== '') {
            $term = $filters['search'];
            $query->where(static function ($q) use ($term): void {
                $q->where('title', 'like', "%{$term}%")
                    ->orWhere('excerpt', 'like', "%{$term}%")
                    ->orWhere('category', 'like', "%{$term}%");
            });
        }

        if (isset($filters['category']) && is_string($filters['category']) && $filters['category'] !== '') {
            $query->where('category', $filters['category']);
        }

        if (isset($filters['published']) && is_bool($filters['published'])) {
            $query->where('is_published', $filters['published']);
        }

        return $query
            ->orderByDesc('created_at')
            ->paginate($perPage);
    }

    public function slugExists(string $slug, ?string $ignoreId = null): bool
    {
        $query = BlogPost::query()->where('slug', $slug);

        if ($ignoreId !== null && $this->isValidObjectId($ignoreId)) {
            $query->where('_id', '!=', $ignoreId);
        }

        return $query->exists();
    }

    public function findById(string $id): ?BlogPost
    {
        if (! $this->isValidObjectId($id)) {
            return null;
        }

        return BlogPost::query()->where('_id', $id)->first();
    }

    public function create(array $data): BlogPost
    {
        /** @var BlogPost */
        return BlogPost::query()->create($data);
    }

    public function update(BlogPost $post, array $data): BlogPost
    {
        $post->fill($data);
        $post->save();

        return $post->refresh();
    }

    public function delete(BlogPost $post): bool
    {
        return (bool) $post->delete();
    }
}
