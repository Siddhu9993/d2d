<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\Course;
use App\Repositories\Contracts\CourseRepositoryInterface;
use App\Support\SafeUrl;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;

class CourseService
{
    public const CACHE_KEY_PUBLISHED = 'public:courses:published';

    public const CACHE_KEY_FEATURED = 'public:courses:featured';

    public function __construct(
        private readonly CourseRepositoryInterface $courses,
    ) {}

    /**
     * @return list<array<string, mixed>>
     */
    public function publishedCourses(): array
    {
        /** @var list<array<string, mixed>> */
        return Cache::remember(self::CACHE_KEY_PUBLISHED, now()->addMinutes(15), function (): array {
            return array_values(
                $this->courses
                    ->getPublished()
                    ->map(fn (Course $course): array => $this->serialize($course))
                    ->all(),
            );
        });
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function featuredCourses(): array
    {
        /** @var list<array<string, mixed>> */
        return Cache::remember(self::CACHE_KEY_FEATURED, now()->addMinutes(15), function (): array {
            return array_values(
                $this->courses
                    ->getFeaturedPublished()
                    ->map(fn (Course $course): array => $this->serialize($course))
                    ->all(),
            );
        });
    }

    /**
     * @param  array<string, mixed>  $filters
     * @return LengthAwarePaginator<int, Course>
     */
    public function paginateForAdmin(array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        return $this->courses->paginateForAdmin($filters, $perPage);
    }

    public function findById(string $id): ?Course
    {
        return $this->courses->findById($id);
    }

    public function ensureUniqueSlug(string $candidate, ?string $ignoreId = null): string
    {
        $base = Str::slug($candidate) ?: 'course';
        $slug = $base;
        $suffix = 2;

        while ($this->courses->slugExists($slug, $ignoreId)) {
            $slug = $base.'-'.$suffix;
            $suffix++;
        }

        return $slug;
    }

    /**
     * @return array{total: int, published: int, featured: int}
     */
    public function dashboardCounts(): array
    {
        return $this->courses->countsForDashboard();
    }

    public function forgetCache(): void
    {
        Cache::forget(self::CACHE_KEY_PUBLISHED);
        Cache::forget(self::CACHE_KEY_FEATURED);
    }

    /**
     * @return array<string, mixed>|null
     */
    public function findPublishedBySlug(string $slug): ?array
    {
        $course = $this->courses->findPublishedBySlug($slug);

        return $course !== null ? $this->serialize($course) : null;
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function relatedPublishedCourses(string $excludeSlug, int $limit = 3): array
    {
        return array_values(
            $this->courses
                ->getRelatedPublished($excludeSlug, $limit)
                ->map(fn (Course $course): array => $this->serialize($course))
                ->all(),
        );
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function createCourse(array $data): Course
    {
        $data['thumbnail_url'] = SafeUrl::sanitizeHttpUrl(
            isset($data['thumbnail_url']) && is_string($data['thumbnail_url']) ? $data['thumbnail_url'] : null,
        );

        return $this->courses->create($data);
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function updateCourse(Course $course, array $data): Course
    {
        if (array_key_exists('thumbnail_url', $data)) {
            $data['thumbnail_url'] = SafeUrl::sanitizeHttpUrl(
                is_string($data['thumbnail_url']) ? $data['thumbnail_url'] : null,
            );
        }

        return $this->courses->update($course, $data);
    }

    public function deleteCourse(Course $course): bool
    {
        return $this->courses->delete($course);
    }

    /**
     * @return array<string, mixed>
     */
    public function serialize(Course $course): array
    {
        return [
            'id' => (string) $course->id,
            'title' => $course->title,
            'slug' => $course->slug,
            'category' => $course->category,
            'description' => $course->description,
            'thumbnail_url' => SafeUrl::sanitizeHttpUrl($course->thumbnail_url),
            'difficulty' => $course->difficulty,
            'technologies' => $course->technologies,
            'syllabus_summary' => $course->syllabus_summary,
            'learning_outcomes' => $course->learning_outcomes,
            'prerequisites' => $course->prerequisites,
            'practical_projects' => $course->practical_projects ?? [],
            'duration' => $course->duration,
            'is_featured' => (bool) $course->is_featured,
            'is_published' => (bool) $course->is_published,
            'sort_order' => (int) $course->sort_order,
            'created_at' => $course->created_at?->toIso8601String(),
            'updated_at' => $course->updated_at?->toIso8601String(),
        ];
    }
}
