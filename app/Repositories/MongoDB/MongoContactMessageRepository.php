<?php

declare(strict_types=1);

namespace App\Repositories\MongoDB;

use App\Models\ContactMessage;
use App\Repositories\Contracts\ContactMessageRepositoryInterface;
use App\Repositories\MongoDB\Concerns\ValidatesObjectId;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class MongoContactMessageRepository implements ContactMessageRepositoryInterface
{
    use ValidatesObjectId;

    public function paginateForAdmin(array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        $query = ContactMessage::query();

        if (isset($filters['search']) && is_string($filters['search']) && $filters['search'] !== '') {
            $term = $filters['search'];
            $query->where(static function ($q) use ($term): void {
                $q->where('name', 'like', "%{$term}%")
                    ->orWhere('email', 'like', "%{$term}%")
                    ->orWhere('subject', 'like', "%{$term}%")
                    ->orWhere('message', 'like', "%{$term}%");
            });
        }

        if (isset($filters['status']) && is_string($filters['status']) && $filters['status'] !== '') {
            $query->where('status', $filters['status']);
        }

        return $query
            ->orderByDesc('created_at')
            ->paginate($perPage);
    }

    public function countByStatus(): array
    {
        $counts = [];

        foreach (ContactMessage::STATUSES as $status) {
            $counts[$status] = ContactMessage::query()->where('status', $status)->count();
        }

        $counts['total'] = array_sum($counts);

        return $counts;
    }

    public function findById(string $id): ?ContactMessage
    {
        if (! $this->isValidObjectId($id)) {
            return null;
        }

        return ContactMessage::query()->where('_id', $id)->first();
    }

    public function create(array $data): ContactMessage
    {
        /** @var ContactMessage */
        return ContactMessage::query()->create($data);
    }

    public function update(ContactMessage $message, array $data): ContactMessage
    {
        $message->fill($data);
        $message->save();

        return $message->refresh();
    }

    public function delete(ContactMessage $message): bool
    {
        return (bool) $message->delete();
    }
}
