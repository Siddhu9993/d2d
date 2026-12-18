<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\AdminUser;
use App\Models\ContactMessage;
use App\Repositories\Contracts\ContactMessageRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class ContactMessageService
{
    public function __construct(
        private readonly ContactMessageRepositoryInterface $messages,
        private readonly ActivityLogService $activityLogs,
    ) {}

    /**
     * @param  array<string, mixed>  $payload
     */
    public function submitPublicMessage(array $payload, ?string $ipAddress = null): ContactMessage
    {
        $message = $this->messages->create([
            'name' => trim((string) ($payload['name'] ?? '')),
            'email' => strtolower(trim((string) ($payload['email'] ?? ''))),
            'phone' => isset($payload['phone']) && is_string($payload['phone']) && trim($payload['phone']) !== ''
                ? trim($payload['phone'])
                : null,
            'subject' => trim((string) ($payload['subject'] ?? 'General Contact')),
            'message' => trim((string) ($payload['message'] ?? '')),
            'status' => ContactMessage::STATUS_UNREAD,
            'source_ip_hash' => $ipAddress !== null ? hash('sha256', $ipAddress) : null,
            'resolved_at' => null,
        ]);

        $this->activityLogs->record(
            action: 'contact_message.submitted',
            description: "New contact message from {$message->name} ({$message->subject}).",
            subjectType: 'contact_message',
            subjectId: (string) $message->id,
            ipAddress: $ipAddress !== null ? hash('sha256', $ipAddress) : null,
        );

        return $message;
    }

    /**
     * @param  array<string, mixed>  $filters
     * @return LengthAwarePaginator<int, ContactMessage>
     */
    public function paginateForAdmin(array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        return $this->messages->paginateForAdmin($filters, $perPage);
    }

    /**
     * @return array<string, int>
     */
    public function statusCounts(): array
    {
        return $this->messages->countByStatus();
    }

    public function findById(string $id): ?ContactMessage
    {
        return $this->messages->findById($id);
    }

    public function updateStatus(ContactMessage $message, string $status, AdminUser $admin, ?string $ipAddress = null): ContactMessage
    {
        $updated = $this->messages->update($message, [
            'status' => $status,
            'resolved_at' => $status === ContactMessage::STATUS_RESOLVED ? now() : null,
        ]);

        $this->activityLogs->record(
            action: 'contact_message.status_updated',
            description: "Marked contact message from {$updated->name} as {$status}.",
            subjectType: 'contact_message',
            subjectId: (string) $updated->id,
            adminUserId: (string) $admin->getAuthIdentifier(),
            adminEmail: $admin->email,
            ipAddress: $ipAddress,
        );

        return $updated;
    }

    public function delete(ContactMessage $message, AdminUser $admin, ?string $ipAddress = null): bool
    {
        $id = (string) $message->id;
        $name = $message->name;
        $deleted = $this->messages->delete($message);

        if ($deleted) {
            $this->activityLogs->record(
                action: 'contact_message.deleted',
                description: "Deleted contact message from {$name}.",
                subjectType: 'contact_message',
                subjectId: $id,
                adminUserId: (string) $admin->getAuthIdentifier(),
                adminEmail: $admin->email,
                ipAddress: $ipAddress,
            );
        }

        return $deleted;
    }

    /**
     * @return array<string, mixed>
     */
    public function serialize(ContactMessage $message): array
    {
        return [
            'id' => (string) $message->id,
            'name' => $message->name,
            'email' => $message->email,
            'phone' => $message->phone,
            'subject' => $message->subject,
            'message' => $message->message,
            'status' => $message->status,
            'resolved_at' => $message->resolved_at?->toIso8601String(),
            'created_at' => $message->created_at?->toIso8601String(),
        ];
    }
}
