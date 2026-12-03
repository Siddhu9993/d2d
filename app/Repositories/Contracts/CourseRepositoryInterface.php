<?php

declare(strict_types=1);

namespace App\Repositories\Contracts;

use App\Models\Course;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;

interface CourseRepositoryInterface
{
    /**
     * @return Collection<int, Course>
     */
    public function getPublished(): Collection;

    /**
     * @return Collection<int, Course>
     */
    public function getFeaturedPublished(): Collection;

    public function findPublishedBySlug(string $slug): ?Course;

    /**
     * @return Collection<int, Course>
     */
    public function getRelatedPublished(string $excludeSlug, int $limit = 3): Collection;

    /**
     * @return Collection<int, Course>
     */
    public function allOrdered(): Collection;

    /**
     * @param  array<string, mixed>  $filters
     * @return LengthAwarePaginator<int, Course>
     */
    public function paginateForAdmin(array $filters = [], int $perPage = 15): LengthAwarePaginator;

    public function slugExists(string $slug, ?string $ignoreId = null): bool;

    /**
     * @return array{total: int, published: int, featured: int}
     */
    public function countsForDashboard(): array;

    public function findById(string $id): ?Course;

    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data): Course;

    /**
     * @param  array<string, mixed>  $data
     */
    public function update(Course $course, array $data): Course;

    public function delete(Course $course): bool;
}
