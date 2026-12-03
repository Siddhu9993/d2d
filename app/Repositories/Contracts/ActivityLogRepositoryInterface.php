<?php

declare(strict_types=1);

namespace App\Repositories\Contracts;

use App\Models\ActivityLog;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;

interface ActivityLogRepositoryInterface
{
    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data): ActivityLog;

    /**
     * @return Collection<int, ActivityLog>
     */
    public function recent(int $limit = 50): Collection;

    /**
     * @param  array<string, mixed>  $filters
     * @return LengthAwarePaginator<int, ActivityLog>
     */
    public function paginateForAdmin(array $filters = [], int $perPage = 25): LengthAwarePaginator;

    /**
     * @return Collection<int, ActivityLog>
     */
    public function forSubject(string $subjectType, string $subjectId, int $limit = 25): Collection;
}
