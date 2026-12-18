<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\AdminUser;
use App\Models\Faq;
use App\Repositories\Contracts\FaqRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class FaqService
{
    public function __construct(
        private readonly FaqRepositoryInterface $faqs,
        private readonly ActivityLogService $activityLogs,
    ) {}

    /**
     * @return list<array<string, mixed>>
     */
    public function getPublishedForPublic(): array
    {
        return array_values(
            $this->faqs->getPublished()
                ->map(fn (Faq $faq): array => $this->serialize($faq))
                ->all(),
        );
    }

    /**
     * @param  array<string, mixed>  $filters
     * @return LengthAwarePaginator<int, Faq>
     */
    public function paginateForAdmin(array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        return $this->faqs->paginateForAdmin($filters, $perPage);
    }

    public function findById(string $id): ?Faq
    {
        return $this->faqs->findById($id);
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data, AdminUser $admin, ?string $ipAddress = null): Faq
    {
        $created = $this->faqs->create($data);

        $this->activityLogs->record(
            action: 'faq.created',
            description: "Created FAQ: {$created->question}",
            subjectType: 'faq',
            subjectId: (string) $created->id,
            adminUserId: (string) $admin->getAuthIdentifier(),
            adminEmail: $admin->email,
            ipAddress: $ipAddress,
        );

        return $created;
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function update(Faq $faq, array $data, AdminUser $admin, ?string $ipAddress = null): Faq
    {
        $updated = $this->faqs->update($faq, $data);

        $this->activityLogs->record(
            action: 'faq.updated',
            description: "Updated FAQ: {$updated->question}",
            subjectType: 'faq',
            subjectId: (string) $updated->id,
            adminUserId: (string) $admin->getAuthIdentifier(),
            adminEmail: $admin->email,
            ipAddress: $ipAddress,
        );

        return $updated;
    }

    public function delete(Faq $faq, AdminUser $admin, ?string $ipAddress = null): bool
    {
        $id = (string) $faq->id;
        $q = $faq->question;
        $deleted = $this->faqs->delete($faq);

        if ($deleted) {
            $this->activityLogs->record(
                action: 'faq.deleted',
                description: "Deleted FAQ: {$q}",
                subjectType: 'faq',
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
    public function serialize(Faq $faq): array
    {
        return [
            'id' => (string) $faq->id,
            'question' => $faq->question,
            'answer' => $faq->answer,
            'category' => $faq->category,
            'is_published' => (bool) $faq->is_published,
            'sort_order' => (int) $faq->sort_order,
        ];
    }
}
