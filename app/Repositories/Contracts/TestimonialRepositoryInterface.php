<?php

declare(strict_types=1);

namespace App\Repositories\Contracts;

use App\Models\Testimonial;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;

interface TestimonialRepositoryInterface
{
    /**
     * @return Collection<int, Testimonial>
     */
    public function getPublished(): Collection;

    /**
     * @param  array<string, mixed>  $filters
     * @return LengthAwarePaginator<int, Testimonial>
     */
    public function paginateForAdmin(array $filters = [], int $perPage = 15): LengthAwarePaginator;

    public function findById(string $id): ?Testimonial;

    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data): Testimonial;

    /**
     * @param  array<string, mixed>  $data
     */
    public function update(Testimonial $testimonial, array $data): Testimonial;

    public function delete(Testimonial $testimonial): bool;
}
