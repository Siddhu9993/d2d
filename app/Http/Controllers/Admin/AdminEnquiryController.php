<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreEnquiryNoteRequest;
use App\Http\Requests\Admin\UpdateEnquiryStatusRequest;
use App\Models\ActivityLog;
use App\Models\AdminUser;
use App\Models\Enquiry;
use App\Models\EnquiryNote;
use App\Repositories\Contracts\CourseRepositoryInterface;
use App\Services\ActivityLogService;
use App\Services\EnquiryService;
use App\Support\PaginationPayload;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class AdminEnquiryController extends Controller
{
    public function __construct(
        private readonly EnquiryService $enquiries,
        private readonly CourseRepositoryInterface $courses,
        private readonly ActivityLogService $activityLogs,
    ) {}

    public function index(Request $request): Response
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        Gate::forUser($admin)->authorize('viewAny', Enquiry::class);

        $filters = [
            'search' => is_string($request->query('search')) ? trim($request->query('search')) : '',
            'status' => is_string($request->query('status')) ? trim($request->query('status')) : '',
            'course_id' => is_string($request->query('course_id')) ? trim($request->query('course_id')) : '',
            'date_from' => is_string($request->query('date_from')) ? trim($request->query('date_from')) : '',
            'date_to' => is_string($request->query('date_to')) ? trim($request->query('date_to')) : '',
            'sort' => $request->query('sort') === 'oldest' ? 'oldest' : 'newest',
            'is_archived' => filter_var($request->query('archived', false), FILTER_VALIDATE_BOOLEAN),
        ];

        $paginator = $this->enquiries->paginateForAdmin($filters, 15);
        $paginator->appends($request->query());

        $courseOptions = $this->courses
            ->allOrdered()
            ->map(static fn ($course): array => [
                'id' => (string) $course->id,
                'title' => $course->title,
            ])
            ->values()
            ->all();

        return Inertia::render('admin/enquiries/index', [
            'enquiries' => PaginationPayload::from(
                $paginator,
                fn (Enquiry $enquiry): array => $this->enquiries->serializeForAdmin($enquiry),
            ),
            'filters' => [
                'search' => $filters['search'],
                'status' => $filters['status'],
                'course_id' => $filters['course_id'],
                'date_from' => $filters['date_from'],
                'date_to' => $filters['date_to'],
                'sort' => $filters['sort'],
                'archived' => $filters['is_archived'],
            ],
            'statusCounts' => $this->enquiries->statusCounts(),
            'courseOptions' => $courseOptions,
            'statuses' => Enquiry::STATUSES,
        ]);
    }

    public function export(Request $request): StreamedResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        Gate::forUser($admin)->authorize('viewAny', Enquiry::class);

        $filters = [
            'search' => is_string($request->query('search')) ? trim($request->query('search')) : '',
            'status' => is_string($request->query('status')) ? trim($request->query('status')) : '',
            'course_id' => is_string($request->query('course_id')) ? trim($request->query('course_id')) : '',
            'date_from' => is_string($request->query('date_from')) ? trim($request->query('date_from')) : '',
            'date_to' => is_string($request->query('date_to')) ? trim($request->query('date_to')) : '',
            'sort' => $request->query('sort') === 'oldest' ? 'oldest' : 'newest',
            'is_archived' => filter_var($request->query('archived', false), FILTER_VALIDATE_BOOLEAN),
        ];

        $records = $this->enquiries->filterForExport($filters);
        $filename = 'dream2dev-enquiries-'.now()->format('Y-m-d').'.csv';

        return response()->streamDownload(function () use ($records): void {
            $handle = fopen('php://output', 'wb');
            if ($handle === false) {
                return;
            }

            fputcsv($handle, [
                'Reference',
                'Full Name',
                'Email',
                'Mobile',
                'Course',
                'Education',
                'Experience',
                'Preferred Mode',
                'Preferred Contact',
                'Source',
                'Status',
                'Follow Up At',
                'Message',
                'Submitted At',
            ]);

            foreach ($records as $enquiry) {
                fputcsv($handle, [
                    $enquiry->reference_code ?? (string) $enquiry->id,
                    $enquiry->full_name,
                    $enquiry->email,
                    $enquiry->phone,
                    $enquiry->course_title,
                    $enquiry->education ?? '',
                    $enquiry->experience_level ?? '',
                    $enquiry->preferred_mode ?? '',
                    $enquiry->preferred_contact_method ?? '',
                    $enquiry->source_page ?? 'contact',
                    $enquiry->status,
                    $enquiry->follow_up_at?->toIso8601String() ?? '',
                    $enquiry->message,
                    $enquiry->created_at?->toIso8601String() ?? '',
                ]);
            }

            fclose($handle);
        }, $filename, [
            'Content-Type' => 'text/csv; charset=UTF-8',
        ]);
    }

    public function show(Request $request, string $id): Response
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        $enquiry = $this->enquiries->findById($id);
        if ($enquiry === null) {
            abort(404);
        }

        Gate::forUser($admin)->authorize('view', $enquiry);

        $history = $this->activityLogs
            ->forSubject('enquiry', (string) $enquiry->id, 25)
            ->map(fn (ActivityLog $log): array => $this->activityLogs->serialize($log))
            ->values()
            ->all();

        return Inertia::render('admin/enquiries/show', [
            'enquiry' => $this->enquiries->serializeForAdmin($enquiry),
            'notes' => $this->enquiries->notesForEnquiry($enquiry),
            'history' => $history,
            'statuses' => Enquiry::STATUSES,
        ]);
    }

    public function updateStatus(UpdateEnquiryStatusRequest $request, string $id): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        $enquiry = $this->enquiries->findById($id);
        if ($enquiry === null) {
            abort(404);
        }

        Gate::forUser($admin)->authorize('update', $enquiry);

        $validated = $request->validated();

        $this->enquiries->updateStatus(
            enquiry: $enquiry,
            status: (string) $validated['status'],
            followUpAt: isset($validated['follow_up_at']) && is_string($validated['follow_up_at'])
                ? $validated['follow_up_at']
                : null,
            admin: $admin,
            ipAddress: $request->ip(),
        );

        return back()->with('status', 'Enquiry status updated successfully.');
    }

    public function storeNote(StoreEnquiryNoteRequest $request, string $id): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        $enquiry = $this->enquiries->findById($id);
        if ($enquiry === null) {
            abort(404);
        }

        Gate::forUser($admin)->authorize('create', EnquiryNote::class);

        $this->enquiries->addNote(
            enquiry: $enquiry,
            note: (string) $request->validated('note'),
            admin: $admin,
            ipAddress: $request->ip(),
        );

        return back()->with('status', 'Internal note added.');
    }

    public function archive(Request $request, string $id): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        $enquiry = $this->enquiries->findById($id);
        if ($enquiry === null) {
            abort(404);
        }

        Gate::forUser($admin)->authorize('update', $enquiry);

        $this->enquiries->setArchived($enquiry, true, $admin, $request->ip());

        return back()->with('status', 'Enquiry archived.');
    }

    public function unarchive(Request $request, string $id): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        $enquiry = $this->enquiries->findById($id);
        if ($enquiry === null) {
            abort(404);
        }

        Gate::forUser($admin)->authorize('update', $enquiry);

        $this->enquiries->setArchived($enquiry, false, $admin, $request->ip());

        return back()->with('status', 'Enquiry restored from archive.');
    }

    public function destroy(Request $request, string $id): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        $enquiry = $this->enquiries->findById($id);
        if ($enquiry === null) {
            abort(404);
        }

        Gate::forUser($admin)->authorize('delete', $enquiry);

        $this->enquiries->deleteEnquiry($enquiry, $admin, $request->ip());

        return redirect()
            ->route('admin.enquiries.index')
            ->with('status', 'Enquiry deleted permanently.');
    }
}
