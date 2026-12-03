<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\ActivityLog;
use App\Repositories\Contracts\ActivityLogRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;

class ActivityLogService
{
    public function __construct(
        private readonly ActivityLogRepositoryInterface $logs,
    ) {}

    /**
     * @param  array<string, mixed>  $metadata
     */
    public function record(
        string $action,
        string $description,
        ?string $subjectType = null,
        ?string $subjectId = null,
        ?string $adminUserId = null,
        ?string $adminEmail = null,
        array $metadata = [],
        ?string $ipAddress = null,
    ): ActivityLog {
        return $this->logs->create([
            'admin_user_id' => $adminUserId,
            'admin_email' => $adminEmail,
            'action' => $action,
            'subject_type' => $subjectType,
            'subject_id' => $subjectId,
            'description' => $description,
            'metadata' => $metadata,
            'ip_address' => $ipAddress,
        ]);
    }

    /**
     * @return Collection<int, ActivityLog>
     */
    public function recent(int $limit = 50): Collection
    {
        return $this->logs->recent($limit);
    }

    /**
     * @param  array<string, mixed>  $filters
     * @return LengthAwarePaginator<int, ActivityLog>
     */
    public function paginateForAdmin(array $filters = [], int $perPage = 25): LengthAwarePaginator
    {
        return $this->logs->paginateForAdmin($filters, $perPage);
    }

    /**
     * @return Collection<int, ActivityLog>
     */
    public function forSubject(string $subjectType, string $subjectId, int $limit = 25): Collection
    {
        return $this->logs->forSubject($subjectType, $subjectId, $limit);
    }

    /**
     * @return array<string, mixed>
     */
    public function serialize(ActivityLog $log): array
    {
        return [
            'id' => (string) $log->getKey(),
            'admin_user_id' => $log->admin_user_id,
            'admin_email' => $log->admin_email,
            'action' => $log->action,
            'subject_type' => $log->subject_type,
            'subject_id' => $log->subject_id,
            'description' => $log->description,
            'ip_address' => $log->ip_address,
            'created_at' => $log->created_at?->toIso8601String(),
        ];
    }
}
