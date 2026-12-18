<?php

declare(strict_types=1);

namespace App\Repositories\Contracts;

use App\Models\ContactMessage;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

interface ContactMessageRepositoryInterface
{
    /**
     * @param  array<string, mixed>  $filters
     * @return LengthAwarePaginator<int, ContactMessage>
     */
    public function paginateForAdmin(array $filters = [], int $perPage = 15): LengthAwarePaginator;

    /**
     * @return array<string, int>
     */
    public function countByStatus(): array;

    public function findById(string $id): ?ContactMessage;

    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data): ContactMessage;

    /**
     * @param  array<string, mixed>  $data
     */
    public function update(ContactMessage $message, array $data): ContactMessage;

    public function delete(ContactMessage $message): bool;
}
