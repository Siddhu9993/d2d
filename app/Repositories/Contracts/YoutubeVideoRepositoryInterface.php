<?php

declare(strict_types=1);

namespace App\Repositories\Contracts;

use App\Models\YoutubeVideo;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;

interface YoutubeVideoRepositoryInterface
{
    /**
     * @return Collection<int, YoutubeVideo>
     */
    public function getVisible(): Collection;

    /**
     * @return Collection<int, YoutubeVideo>
     */
    public function getFeaturedVisible(): Collection;

    /**
     * @return Collection<int, YoutubeVideo>
     */
    public function allOrdered(): Collection;

    /**
     * @param  array<string, mixed>  $filters
     * @return LengthAwarePaginator<int, YoutubeVideo>
     */
    public function paginateForAdmin(array $filters = [], int $perPage = 15): LengthAwarePaginator;

    public function youtubeIdExists(string $youtubeId, ?string $ignoreId = null): bool;

    /**
     * @return array{total: int, visible: int, featured: int}
     */
    public function countsForDashboard(): array;

    public function findById(string $id): ?YoutubeVideo;

    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data): YoutubeVideo;

    /**
     * @param  array<string, mixed>  $data
     */
    public function update(YoutubeVideo $video, array $data): YoutubeVideo;

    public function delete(YoutubeVideo $video): bool;
}
