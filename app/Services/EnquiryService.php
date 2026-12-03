<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\AdminUser;
use App\Models\Enquiry;
use App\Models\EnquiryNote;
use App\Repositories\Contracts\CourseRepositoryInterface;
use App\Repositories\Contracts\EnquiryNoteRepositoryInterface;
use App\Repositories\Contracts\EnquiryRepositoryInterface;
use Carbon\CarbonImmutable;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;
use Illuminate\Validation\ValidationException;

class EnquiryService
{
    private const DUPLICATE_WINDOW_HOURS = 24;

    public function __construct(
        private readonly EnquiryRepositoryInterface $enquiries,
        private readonly EnquiryNoteRepositoryInterface $notes,
        private readonly CourseRepositoryInterface $courses,
        private readonly ActivityLogService $activityLogs,
    ) {}

    /**
     * Validate published course, prevent duplicate submissions, snapshot course metadata,
     * and persist a new student enquiry in MongoDB.
     *
     * @param  array{full_name: string, phone: string, email: string, course_slug: string, message: string}  $payload
     */
    public function submitPublicEnquiry(array $payload, ?string $ipAddress = null): Enquiry
    {
        $courseSlug = trim($payload['course_slug']);
        $course = $this->courses->findPublishedBySlug($courseSlug);

        if ($course === null) {
            throw ValidationException::withMessages([
                'course_slug' => 'Please select a valid published Dream2Dev course.',
            ]);
        }

        $normalizedEmail = strtolower(trim($payload['email']));
        $normalizedPhone = (string) preg_replace('/[\s\-()]/', '', trim($payload['phone']));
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

        $enquiry = $this->enquiries->create([
            'full_name' => trim($payload['full_name']),
            'phone' => $normalizedPhone,
            'email' => $normalizedEmail,
            'course_id' => $course->id,
            'course_title' => $course->title,
            'course_slug' => $course->slug,
            'message' => trim($payload['message']),
            'status' => Enquiry::STATUS_NEW,
            'follow_up_at' => null,
            'is_archived' => false,
            'dedup_hash' => $dedupHash,
            'source_ip_hash' => $ipAddress !== null ? hash('sha256', $ipAddress) : null,
        ]);

        $this->activityLogs->record(
            action: 'enquiry.submitted',
            description: "New student enquiry submitted for {$course->title}.",
            subjectType: 'enquiry',
            subjectId: (string) $enquiry->id,
            metadata: [
                'course_slug' => $course->slug,
                'status' => Enquiry::STATUS_NEW,
            ],
            ipAddress: $ipAddress !== null ? hash('sha256', $ipAddress) : null,
        );

        return $enquiry;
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

        $updated = $this->enquiries->update($enquiry, [
            'status' => $status,
            'follow_up_at' => $parsedFollowUp,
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
     * @return array<string, mixed>
     */
    public function serializeForAdmin(Enquiry $enquiry): array
    {
        return [
            'id' => (string) $enquiry->id,
            'full_name' => $enquiry->full_name,
            'phone' => $enquiry->phone,
            'email' => $enquiry->email,
            'course_id' => $enquiry->course_id,
            'course_title' => $enquiry->course_title,
            'course_slug' => $enquiry->course_slug,
            'message' => $enquiry->message,
            'status' => $enquiry->status,
            'follow_up_at' => $enquiry->follow_up_at?->toIso8601String(),
            'is_archived' => (bool) $enquiry->is_archived,
            'created_at' => $enquiry->created_at?->toIso8601String(),
            'updated_at' => $enquiry->updated_at?->toIso8601String(),
        ];
    }
}
