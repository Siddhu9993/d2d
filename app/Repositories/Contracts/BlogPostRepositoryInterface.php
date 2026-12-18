<?php

declare(strict_types=1);

namespace App\Repositories\Contracts;

use App\Models\BlogPost;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;

interface BlogPostRepositoryInterface
{
    /**
     * @return Collection<int, BlogPost>
     */
    public function getPublished(): Collection;

    public function findPublishedBySlug(string $slug): ?BlogPost;

    /**
     * @return Collection<int, BlogPost>
     */
    public function getRelatedPublished(string $excludeSlug, string $category, int $limit = 3): Collection;

    /**
     * @param  array<string, mixed>  $filters
     * @return LengthAwarePaginator<int, BlogPost>
     */
    public function paginateForAdmin(array $filters = [], int $perPage = 15): LengthAwarePaginator;

    public function slugExists(string $slug, ?string $ignoreId = null): bool;

    public function findById(string $id): ?BlogPost;

    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data): BlogPost;

    /**
     * @param  array<string, mixed>  $data
     */
    public function update(BlogPost $post, array $data): BlogPost;

    public function delete(BlogPost $post): bool;
}
