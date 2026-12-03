<?php

declare(strict_types=1);

namespace App\Repositories\MongoDB;

use App\Models\ActivityLog;
use App\Repositories\Contracts\ActivityLogRepositoryInterface;
use Carbon\CarbonImmutable;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;
use Throwable;

class MongoActivityLogRepository implements ActivityLogRepositoryInterface
{
    public function create(array $data): ActivityLog
    {
        return ActivityLog::query()->create($data);
    }

    public function recent(int $limit = 50): Collection
    {
        return ActivityLog::query()
            ->orderByDesc('created_at')
            ->limit($limit)
            ->get();
    }

    public function paginateForAdmin(array $filters = [], int $perPage = 25): LengthAwarePaginator
    {
        $query = ActivityLog::query();

        if (! empty($filters['action']) && is_string($filters['action'])) {
            $term = preg_quote(mb_substr(trim($filters['action']), 0, 80), '/');
            if ($term !== '') {
                $query->where('action', 'regex', "/^{$term}/i");
            }
        }

        if (! empty($filters['date_from']) && is_string($filters['date_from'])) {
            try {
                $query->where('created_at', '>=', CarbonImmutable::parse($filters['date_from'])->startOfDay());
            } catch (Throwable) {
                // Ignore invalid date input
            }
        }

        if (! empty($filters['date_to']) && is_string($filters['date_to'])) {
            try {
                $query->where('created_at', '<=', CarbonImmutable::parse($filters['date_to'])->endOfDay());
            } catch (Throwable) {
                // Ignore invalid date input
            }
        }

        if (! empty($filters['search']) && is_string($filters['search'])) {
            $term = preg_quote(mb_substr(trim($filters['search']), 0, 100), '/');
            if ($term !== '') {
                $query->where(function ($sub) use ($term): void {
                    $sub->where('description', 'regex', "/{$term}/i")
                        ->orWhere('action', 'regex', "/{$term}/i")
                        ->orWhere('admin_email', 'regex', "/{$term}/i");
                });
            }
        }

        return $query->orderByDesc('created_at')->paginate($perPage);
    }

    public function forSubject(string $subjectType, string $subjectId, int $limit = 25): Collection
    {
        return ActivityLog::query()
            ->where('subject_type', $subjectType)
            ->where('subject_id', $subjectId)
            ->orderByDesc('created_at')
            ->limit($limit)
            ->get();
    }
}
