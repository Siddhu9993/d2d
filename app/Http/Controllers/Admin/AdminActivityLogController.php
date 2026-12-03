<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\AdminUser;
use App\Services\ActivityLogService;
use App\Support\PaginationPayload;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminActivityLogController extends Controller
{
    public function __construct(
        private readonly ActivityLogService $activityLogs,
    ) {}

    public function index(Request $request): Response
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        Gate::forUser($admin)->authorize('viewAny', ActivityLog::class);

        $filters = [
            'search' => is_string($request->query('search')) ? trim($request->query('search')) : '',
            'action' => is_string($request->query('action')) ? trim($request->query('action')) : '',
            'date_from' => is_string($request->query('date_from')) ? trim($request->query('date_from')) : '',
            'date_to' => is_string($request->query('date_to')) ? trim($request->query('date_to')) : '',
        ];

        $paginator = $this->activityLogs->paginateForAdmin($filters, 25);
        $paginator->appends($request->query());

        return Inertia::render('admin/activity-logs/index', [
            'logs' => PaginationPayload::from(
                $paginator,
                fn (ActivityLog $log): array => $this->activityLogs->serialize($log),
            ),
            'filters' => $filters,
        ]);
    }
}
