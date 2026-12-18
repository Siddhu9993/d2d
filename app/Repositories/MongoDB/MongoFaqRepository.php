<?php

declare(strict_types=1);

namespace App\Repositories\MongoDB;

use App\Models\Faq;
use App\Repositories\Contracts\FaqRepositoryInterface;
use App\Repositories\MongoDB\Concerns\ValidatesObjectId;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;

class MongoFaqRepository implements FaqRepositoryInterface
{
    use ValidatesObjectId;

    public function getPublished(): Collection
    {
        return Faq::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->orderBy('question')
            ->get();
    }

    public function paginateForAdmin(array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        $query = Faq::query();

        if (isset($filters['search']) && is_string($filters['search']) && $filters['search'] !== '') {
            $term = $filters['search'];
            $query->where(static function ($q) use ($term): void {
                $q->where('question', 'like', "%{$term}%")
                    ->orWhere('answer', 'like', "%{$term}%")
                    ->orWhere('category', 'like', "%{$term}%");
            });
        }

        if (isset($filters['category']) && is_string($filters['category']) && $filters['category'] !== '') {
            $query->where('category', $filters['category']);
        }

        return $query
            ->orderBy('sort_order')
            ->orderBy('question')
            ->paginate($perPage);
    }

    public function findById(string $id): ?Faq
    {
        if (! $this->isValidObjectId($id)) {
            return null;
        }

        return Faq::query()->where('_id', $id)->first();
    }

    public function create(array $data): Faq
    {
        /** @var Faq */
        return Faq::query()->create($data);
    }

    public function update(Faq $faq, array $data): Faq
    {
        $faq->fill($data);
        $faq->save();

        return $faq->refresh();
    }

    public function delete(Faq $faq): bool
    {
        return (bool) $faq->delete();
    }
}
