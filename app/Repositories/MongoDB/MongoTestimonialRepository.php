<?php

declare(strict_types=1);

namespace App\Repositories\MongoDB;

use App\Models\Testimonial;
use App\Repositories\Contracts\TestimonialRepositoryInterface;
use App\Repositories\MongoDB\Concerns\ValidatesObjectId;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;

class MongoTestimonialRepository implements TestimonialRepositoryInterface
{
    use ValidatesObjectId;

    public function getPublished(): Collection
    {
        return Testimonial::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->orderByDesc('created_at')
            ->get();
    }

    public function paginateForAdmin(array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        $query = Testimonial::query();

        if (isset($filters['search']) && is_string($filters['search']) && $filters['search'] !== '') {
            $term = $filters['search'];
            $query->where(static function ($q) use ($term): void {
                $q->where('name', 'like', "%{$term}%")
                    ->orWhere('feedback', 'like', "%{$term}%")
                    ->orWhere('course_title', 'like', "%{$term}%");
            });
        }

        if (isset($filters['published']) && is_bool($filters['published'])) {
            $query->where('is_published', $filters['published']);
        }

        return $query
            ->orderBy('sort_order')
            ->orderByDesc('created_at')
            ->paginate($perPage);
    }

    public function findById(string $id): ?Testimonial
    {
        if (! $this->isValidObjectId($id)) {
            return null;
        }

        return Testimonial::query()->where('_id', $id)->first();
    }

    public function create(array $data): Testimonial
    {
        /** @var Testimonial */
        return Testimonial::query()->create($data);
    }

    public function update(Testimonial $testimonial, array $data): Testimonial
    {
        $testimonial->fill($data);
        $testimonial->save();

        return $testimonial->refresh();
    }

    public function delete(Testimonial $testimonial): bool
    {
        return (bool) $testimonial->delete();
    }
}
