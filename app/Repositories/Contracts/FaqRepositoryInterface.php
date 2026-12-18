<?php

declare(strict_types=1);

namespace App\Repositories\Contracts;

use App\Models\Faq;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;

interface FaqRepositoryInterface
{
    /**
     * @return Collection<int, Faq>
     */
    public function getPublished(): Collection;

    /**
     * @param  array<string, mixed>  $filters
     * @return LengthAwarePaginator<int, Faq>
     */
    public function paginateForAdmin(array $filters = [], int $perPage = 15): LengthAwarePaginator;

    public function findById(string $id): ?Faq;

    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data): Faq;

    /**
     * @param  array<string, mixed>  $data
     */
    public function update(Faq $faq, array $data): Faq;

    public function delete(Faq $faq): bool;
}
