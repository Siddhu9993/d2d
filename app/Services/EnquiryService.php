<?php

declare(strict_types=1);

namespace App\Services;

use App\Mail\AdminNewEnquiryMail;
use App\Mail\EnquiryAcknowledgementMail;
use App\Models\AdminUser;
use App\Models\Enquiry;
use App\Models\EnquiryNote;
use App\Repositories\Contracts\CourseRepositoryInterface;
use App\Repositories\Contracts\EnquiryNoteRepositoryInterface;
use App\Repositories\Contracts\EnquiryRepositoryInterface;
use Carbon\CarbonImmutable;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Throwable;

class EnquiryService
{
    private const DUPLICATE_WINDOW_HOURS = 24;

    public function __construct(
        private readonly EnquiryRepositoryInterface $enquiries,
        private readonly EnquiryNoteRepositoryInterface $notes,
        private readonly CourseRepositoryInterface $courses,
        private readonly ActivityLogService $activityLogs,
        private readonly SiteSettingsService $siteSettings,
    ) {}

    /**
     * Validate published course, prevent duplicate submissions, snapshot course metadata,
     * and persist a new student enquiry in MongoDB.
     *
     * @param  array<string, mixed>  $payload
     */
    public function submitPublicEnquiry(array $payload, ?string $ipAddress = null): Enquiry
    {
        $courseSlug = trim((string) ($payload['course_slug'] ?? ''));
        $course = $this->courses->findPublishedBySlug($courseSlug);

        if ($course === null) {
            throw ValidationException::withMessages([
                'course_slug' => 'Please select a valid published Dream2Dev course.',
            ]);
        }

        $normalizedEmail = strtolower(trim((string) ($payload['email'] ?? '')));
        $normalizedPhone = (string) preg_replace('/[\s\-()]/', '', trim((string) ($payload['phone'] ?? '')));
        $dedupHash = hash('sha256', $normalizedEmail.'|'.$normalizedPhone.'|'.$course->id);

        $existing = $this->enquiries->findRecentByDedupHash(
            $dedupHash,
            now()->subHours(self::DUPLICATE_WINDOW_HOURS),
        );

        if ($existing !== null) {
            throw ValidationException::withMessages([
                'email' => 'An enquiry for this course with your details was already submitted recently.',
            ]);
        }

        $referenceCode = 'D2D-'.now()->format('Ymd').'-'.strtoupper(Str::random(4));
        $sourcePage = isset($payload['source_page']) && is_string($payload['source_page']) && $payload['source_page'] !== ''
            ? trim($payload['source_page'])
            : 'contact';

        $enquiry = $this->enquiries->create([
            'full_name' => trim((string) ($payload['full_name'] ?? '')),
            'phone' => $normalizedPhone,
            'email' => $normalizedEmail,
            'course_id' => $course->id,
            'course_title' => $course->title,
            'course_slug' => $course->slug,
            'message' => trim((string) ($payload['message'] ?? '')),
            'reference_code' => $referenceCode,
            'education' => $this->nullableTrim($payload['education'] ?? null),
            'experience_level' => $this->nullableTrim($payload['experience_level'] ?? null),
            'preferred_mode' => $this->nullableTrim($payload['preferred_mode'] ?? null),
            'preferred_contact_method' => $this->nullableTrim($payload['preferred_contact_method'] ?? null),
            'source_page' => $sourcePage,
            'status_history' => [
                [
                    'status' => Enquiry::STATUS_NEW,
                    'changed_at' => now()->toIso8601String(),
                    'changed_by' => 'Visitor',
                    'note' => "Submitted via {$sourcePage}",
                ],
            ],
            'status' => Enquiry::STATUS_NEW,
            'follow_up_at' => null,
            'is_archived' => false,
            'dedup_hash' => $dedupHash,
            'source_ip_hash' => $ipAddress !== null ? hash('sha256', $ipAddress) : null,
        ]);

        $this->activityLogs->record(
            action: 'enquiry.submitted',
            description: "New student enquiry ({$referenceCode}) submitted for {$course->title}.",
            subjectType: 'enquiry',
            subjectId: (string) $enquiry->id,
            metadata: [
                'reference_code' => $referenceCode,
                'course_slug' => $course->slug,
                'source_page' => $sourcePage,
                'status' => Enquiry::STATUS_NEW,
            ],
            ipAddress: $ipAddress !== null ? hash('sha256', $ipAddress) : null,
        );

        $this->dispatchNotifications($enquiry);

        return $enquiry;
    }

    private function nullableTrim(mixed $value): ?string
    {
        if (! is_string($value)) {
            return null;
        }

        $trimmed = trim($value);

        return $trimmed === '' ? null : $trimmed;
    }

    private function dispatchNotifications(Enquiry $enquiry): void
    {
        $settings = $this->siteSettings->getSettings();
        $contactEmail = $settings['contact_email'] ?? null;

        try {
            Mail::to($enquiry->email)->send(new EnquiryAcknowledgementMail($enquiry, $contactEmail));
        } catch (Throwable $exception) {
            Log::warning('Failed to send visitor enquiry acknowledgement email.', [
                'enquiry_id' => (string) $enquiry->id,
                'error' => $exception->getMessage(),
            ]);
        }

        $notifyAdmin = (bool) ($settings['notify_admin_on_enquiry'] ?? true);
        $adminRecipient = $settings['admin_notification_email'] ?? $contactEmail;

        if ($notifyAdmin && is_string($adminRecipient) && $adminRecipient !== '') {
            try {
                $adminUrl = route('admin.enquiries.show', ['id' => (string) $enquiry->id]);
                Mail::to($adminRecipient)->send(new AdminNewEnquiryMail($enquiry, $adminUrl));
            } catch (Throwable $exception) {
                Log::warning('Failed to send admin enquiry notification email.', [
                    'enquiry_id' => (string) $enquiry->id,
                    'error' => $exception->getMessage(),
                ]);
            }
        }
    }

    /**
     * Public-safe response summary (never includes admin notes or internal hashes).
     *
     * @return array<string, mixed>
     */
    public function serializePublicConfirmation(Enquiry $enquiry): array
    {
        return [
            'id' => (string) $enquiry->id,
            'course_title' => $enquiry->course_title,
            'status' => $enquiry->status,
            'created_at' => $enquiry->created_at?->toIso8601String(),
        ];
    }

    /**
     * @param  array<string, mixed>  $filters
     * @return LengthAwarePaginator<int, Enquiry>
     */
    public function paginateForAdmin(array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        return $this->enquiries->paginateForAdmin($filters, $perPage);
    }

    /**
     * @param  array<string, mixed>  $filters
     * @return Collection<int, Enquiry>
     */
    public function recentForAdmin(int $limit = 5, array $filters = []): Collection
    {
        return $this->enquiries->recentForAdmin($limit, $filters);
    }

    public function findById(string $id): ?Enquiry
    {
        return $this->enquiries->findById($id);
    }

    /**
     * @param  array<string, mixed>  $filters
     * @return array<string, int>
     */
    public function statusCounts(array $filters = []): array
    {
        return $this->enquiries->statusCounts($filters);
    }

    /**
     * @param  array<string, mixed>  $filters
     * @return list<array{course_title: string, total: int}>
     */
    public function courseStatistics(array $filters = []): array
    {
        return $this->enquiries->courseStatistics($filters);
    }

    public function updateStatus(
        Enquiry $enquiry,
        string $status,
        ?string $followUpAt,
        AdminUser $admin,
        ?string $ipAddress = null,
    ): Enquiry {
        $previousStatus = $enquiry->status;
        $parsedFollowUp = $followUpAt !== null && trim($followUpAt) !== ''
            ? CarbonImmutable::parse($followUpAt)
            : null;

        $history = $enquiry->status_history;
        $history[] = [
            'status' => $status,
            'changed_at' => now()->toIso8601String(),
            'changed_by' => $admin->name,
            'note' => $parsedFollowUp !== null
                ? 'Follow-up scheduled for '.$parsedFollowUp->format('Y-m-d H:i')
                : null,
        ];

        $updated = $this->enquiries->update($enquiry, [
            'status' => $status,
            'follow_up_at' => $parsedFollowUp,
            'status_history' => $history,
        ]);

        $this->activityLogs->record(
            action: 'enquiry.status_updated',
            description: "Updated enquiry status for {$updated->full_name} from {$previousStatus} to {$status}.",
            subjectType: 'enquiry',
            subjectId: (string) $updated->id,
            adminUserId: (string) $admin->getAuthIdentifier(),
            adminEmail: $admin->email,
            metadata: [
                'previous_status' => $previousStatus,
                'status' => $status,
                'follow_up_at' => $parsedFollowUp?->toIso8601String(),
            ],
            ipAddress: $ipAddress,
        );

        return $updated;
    }

    public function setArchived(
        Enquiry $enquiry,
        bool $archived,
        AdminUser $admin,
        ?string $ipAddress = null,
    ): Enquiry {
        $updated = $this->enquiries->update($enquiry, [
            'is_archived' => $archived,
        ]);

        $this->activityLogs->record(
            action: $archived ? 'enquiry.archived' : 'enquiry.unarchived',
            description: ($archived ? 'Archived' : 'Restored')." enquiry from {$updated->full_name}.",
            subjectType: 'enquiry',
            subjectId: (string) $updated->id,
            adminUserId: (string) $admin->getAuthIdentifier(),
            adminEmail: $admin->email,
            ipAddress: $ipAddress,
        );

        return $updated;
    }

    public function addNote(
        Enquiry $enquiry,
        string $note,
        AdminUser $admin,
        ?string $ipAddress = null,
    ): EnquiryNote {
        $created = $this->notes->create([
            'enquiry_id' => (string) $enquiry->id,
            'admin_user_id' => (string) $admin->getAuthIdentifier(),
            'admin_name' => $admin->name,
            'note' => trim($note),
        ]);

        $this->activityLogs->record(
            action: 'enquiry.note_added',
            description: "Added internal note to enquiry from {$enquiry->full_name}.",
            subjectType: 'enquiry',
            subjectId: (string) $enquiry->id,
            adminUserId: (string) $admin->getAuthIdentifier(),
            adminEmail: $admin->email,
            ipAddress: $ipAddress,
        );

        return $created;
    }

    public function deleteEnquiry(
        Enquiry $enquiry,
        AdminUser $admin,
        ?string $ipAddress = null,
    ): bool {
        $id = (string) $enquiry->id;
        $fullName = $enquiry->full_name;
        $this->notes->deleteForEnquiry($id);
        $deleted = $this->enquiries->delete($enquiry);

        if ($deleted) {
            $this->activityLogs->record(
                action: 'enquiry.deleted',
                description: "Deleted enquiry from {$fullName}.",
                subjectType: 'enquiry',
                subjectId: $id,
                adminUserId: (string) $admin->getAuthIdentifier(),
                adminEmail: $admin->email,
                ipAddress: $ipAddress,
            );
        }

        return $deleted;
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function notesForEnquiry(Enquiry $enquiry): array
    {
        return array_values(
            $this->notes->forEnquiry((string) $enquiry->id)
                ->map(static fn (EnquiryNote $note): array => [
                    'id' => (string) $note->id,
                    'enquiry_id' => (string) $note->enquiry_id,
                    'admin_user_id' => (string) $note->admin_user_id,
                    'admin_name' => $note->admin_name,
                    'note' => $note->note,
                    'created_at' => $note->created_at?->toIso8601String(),
                ])
                ->all(),
        );
    }

    /**
     * @param  array<string, mixed>  $filters
     * @return Collection<int, Enquiry>
     */
    public function filterForExport(array $filters = []): Collection
    {
        return $this->enquiries->filterForAdmin($filters);
    }

    /**
     * @return list<array{source: string, total: int}>
     */
    public function sourceStatistics(): array
    {
        $counts = [];
        foreach ($this->enquiries->filterForAdmin(['is_archived' => false]) as $enquiry) {
            $src = is_string($enquiry->source_page) && $enquiry->source_page !== '' ? $enquiry->source_page : 'contact';
            $counts[$src] = ($counts[$src] ?? 0) + 1;
        }
        arsort($counts);

        $rows = [];
        foreach ($counts as $source => $total) {
            $rows[] = ['source' => $source, 'total' => $total];
        }

        return $rows;
    }

    /**
     * @return list<array{date: string, total: int}>
     */
    public function dailyTrend(int $days = 14): array
    {
        $start = CarbonImmutable::today()->subDays($days - 1);
        $buckets = [];
        for ($i = 0; $i < $days; $i++) {
            $buckets[$start->addDays($i)->format('Y-m-d')] = 0;
        }

        $items = $this->enquiries->filterForAdmin([
            'is_archived' => false,
            'date_from' => $start->format('Y-m-d'),
        ]);

        foreach ($items as $enquiry) {
            $day = $enquiry->created_at?->format('Y-m-d');
            if ($day !== null && isset($buckets[$day])) {
                $buckets[$day]++;
            }
        }

        $rows = [];
        foreach ($buckets as $date => $total) {
            $rows[] = ['date' => $date, 'total' => $total];
        }

        return $rows;
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function upcomingFollowUps(int $limit = 6): array
    {
        return array_values(
            Enquiry::query()
                ->where('is_archived', false)
                ->whereNotNull('follow_up_at')
                ->orderBy('follow_up_at')
                ->limit($limit)
                ->get()
                ->map(fn (Enquiry $enquiry): array => $this->serializeForAdmin($enquiry))
                ->all(),
        );
    }

    /**
     * @return array<string, mixed>
     */
    public function serializeForAdmin(Enquiry $enquiry): array
    {
        return [
            'id' => (string) $enquiry->id,
            'reference_code' => $enquiry->reference_code ?? ('D2D-'.substr((string) $enquiry->id, -6)),
            'full_name' => $enquiry->full_name,
            'phone' => $enquiry->phone,
            'email' => $enquiry->email,
            'course_id' => $enquiry->course_id,
            'course_title' => $enquiry->course_title,
            'course_slug' => $enquiry->course_slug,
            'education' => $enquiry->education,
            'experience_level' => $enquiry->experience_level,
            'preferred_mode' => $enquiry->preferred_mode,
            'preferred_contact_method' => $enquiry->preferred_contact_method,
            'source_page' => $enquiry->source_page ?? 'contact',
            'status_history' => $enquiry->status_history,
            'message' => $enquiry->message,
            'status' => $enquiry->status,
            'follow_up_at' => $enquiry->follow_up_at?->toIso8601String(),
            'is_archived' => (bool) $enquiry->is_archived,
            'created_at' => $enquiry->created_at?->toIso8601String(),
            'updated_at' => $enquiry->updated_at?->toIso8601String(),
        ];
    }
}
