<?php

declare(strict_types=1);

namespace App\Repositories\MongoDB;

use App\Models\Course;
use App\Repositories\Contracts\CourseRepositoryInterface;
use App\Repositories\MongoDB\Concerns\ValidatesObjectId;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;

class MongoCourseRepository implements CourseRepositoryInterface
{
    use ValidatesObjectId;

    public function getPublished(): Collection
    {
        return Course::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->orderBy('title')
            ->get();
    }

    public function getFeaturedPublished(): Collection
    {
        return Course::query()
            ->where('is_published', true)
            ->where('is_featured', true)
            ->orderBy('sort_order')
            ->orderBy('title')
            ->get();
    }

    public function findPublishedBySlug(string $slug): ?Course
    {
        return Course::query()
            ->where('slug', $slug)
            ->where('is_published', true)
            ->first();
    }

    public function getRelatedPublished(string $excludeSlug, int $limit = 3): Collection
    {
        return Course::query()
            ->where('is_published', true)
            ->where('slug', '!=', $excludeSlug)
            ->orderBy('sort_order')
            ->limit($limit)
            ->get();
    }

    public function allOrdered(): Collection
    {
        return Course::query()
            ->orderBy('sort_order')
            ->orderBy('title')
            ->get();
    }

    public function paginateForAdmin(array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        $query = Course::query();

        if (! empty($filters['category']) && is_string($filters['category'])) {
            $query->where('category', $filters['category']);
        }

        if (! empty($filters['difficulty']) && is_string($filters['difficulty'])) {
            $query->where('difficulty', $filters['difficulty']);
        }

        if (isset($filters['is_published']) && $filters['is_published'] !== '') {
            $query->where('is_published', filter_var($filters['is_published'], FILTER_VALIDATE_BOOLEAN));
        }

        if (! empty($filters['search']) && is_string($filters['search'])) {
            $term = preg_quote(trim($filters['search']), '/');
            $query->where(function ($sub) use ($term): void {
                $sub->where('title', 'regex', "/{$term}/i")
                    ->orWhere('slug', 'regex', "/{$term}/i")
                    ->orWhere('category', 'regex', "/{$term}/i");
            });
        }

        return $query->orderBy('sort_order')->orderBy('title')->paginate($perPage);
    }

    public function slugExists(string $slug, ?string $ignoreId = null): bool
    {
        $query = Course::query()->where('slug', $slug);

        if ($ignoreId !== null && $this->isValidObjectId($ignoreId)) {
            $query->where('_id', '!=', $ignoreId);
        }

        return $query->exists();
    }

    public function countsForDashboard(): array
    {
        return [
            'total' => Course::query()->count(),
            'published' => Course::query()->where('is_published', true)->count(),
            'featured' => Course::query()->where('is_published', true)->where('is_featured', true)->count(),
        ];
    }

    public function findById(string $id): ?Course
    {
        if (! $this->isValidObjectId($id)) {
            return null;
        }

        return Course::query()->find($id);
    }

    public function create(array $data): Course
    {
        return Course::query()->create($data);
    }

    public function update(Course $course, array $data): Course
    {
        $course->fill($data);
        $course->save();

        return $course;
    }

    public function delete(Course $course): bool
    {
        return (bool) $course->delete();
    }
}
