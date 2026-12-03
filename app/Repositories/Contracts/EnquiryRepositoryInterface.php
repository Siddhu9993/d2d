<?php

declare(strict_types=1);

namespace App\Repositories\Contracts;

use App\Models\Enquiry;
use Carbon\CarbonInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;

interface EnquiryRepositoryInterface
{
    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data): Enquiry;

    public function findRecentByDedupHash(string $dedupHash, CarbonInterface $since): ?Enquiry;

    public function findById(string $id): ?Enquiry;

    /**
     * @param  array<string, mixed>  $filters
     * @return Collection<int, Enquiry>
     */
    public function filterForAdmin(array $filters = []): Collection;

    /**
     * @param  array<string, mixed>  $filters
     * @return LengthAwarePaginator<int, Enquiry>
     */
    public function paginateForAdmin(array $filters = [], int $perPage = 15): LengthAwarePaginator;

    /**
     * @param  array<string, mixed>  $filters
     * @return Collection<int, Enquiry>
     */
    public function recentForAdmin(int $limit = 5, array $filters = []): Collection;

    /**
     * @param  array<string, mixed>  $data
     */
    public function update(Enquiry $enquiry, array $data): Enquiry;

    public function delete(Enquiry $enquiry): bool;

    /**
     * @param  array<string, mixed>  $filters
     * @return array<string, int>
     */
    public function statusCounts(array $filters = []): array;

    /**
     * @param  array<string, mixed>  $filters
     * @return list<array{course_title: string, total: int}>
     */
    public function courseStatistics(array $filters = []): array;
}
