<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\AdminUser;
use App\Models\Enquiry;
use App\Services\ActivityLogService;
use App\Services\AdminTwoFactorService;
use App\Services\CourseService;
use App\Services\EnquiryService;
use App\Services\YouTubeService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminDashboardController extends Controller
{
    public function __construct(
        private readonly AdminTwoFactorService $twoFactor,
        private readonly EnquiryService $enquiries,
        private readonly CourseService $courses,
        private readonly YouTubeService $videos,
        private readonly ActivityLogService $activityLogs,
    ) {}

    public function __invoke(Request $request): Response
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        Gate::forUser($admin)->authorize('viewAny', Enquiry::class);

        $dateFilters = array_filter([
            'date_from' => $request->query('date_from'),
            'date_to' => $request->query('date_to'),
        ], static fn (mixed $value): bool => is_string($value) && trim($value) !== '');

        $enquiryCounts = $this->enquiries->statusCounts($dateFilters);
        $courseBreakdown = $this->enquiries->courseStatistics($dateFilters);

        $recentEnquiries = $this->enquiries
            ->recentForAdmin(5, $dateFilters)
            ->map(fn (Enquiry $enquiry): array => $this->enquiries->serializeForAdmin($enquiry))
            ->values()
            ->all();

        $recentActivity = $this->activityLogs
            ->recent(8)
            ->map(fn (ActivityLog $log): array => $this->activityLogs->serialize($log))
            ->values()
            ->all();

        return Inertia::render('admin/dashboard', [
            'filters' => [
                'date_from' => $dateFilters['date_from'] ?? '',
                'date_to' => $dateFilters['date_to'] ?? '',
            ],
            'securitySummary' => [
                'two_factor_enabled' => $admin->hasTwoFactorEnabled(),
                'remaining_recovery_codes' => $admin->hasTwoFactorEnabled()
                    ? $this->twoFactor->remainingRecoveryCodesCount($admin)
                    : 0,
                'last_login_at' => $admin->last_login_at?->toIso8601String(),
                'role' => $admin->role,
            ],
            'enquiryStats' => $enquiryCounts,
            'courseStats' => $this->courses->dashboardCounts(),
            'videoStats' => $this->videos->dashboardCounts(),
            'courseEnquiryBreakdown' => $courseBreakdown,
            'enquirySourceBreakdown' => $this->enquiries->sourceStatistics(),
            'enquiryDailyTrend' => $this->enquiries->dailyTrend(14),
            'upcomingFollowUps' => $this->enquiries->upcomingFollowUps(6),
            'recentEnquiries' => $recentEnquiries,
            'recentActivity' => $recentActivity,
        ]);
    }
}
