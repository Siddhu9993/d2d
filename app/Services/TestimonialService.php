<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\AdminUser;
use App\Models\Testimonial;
use App\Repositories\Contracts\TestimonialRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class TestimonialService
{
    public function __construct(
        private readonly TestimonialRepositoryInterface $testimonials,
        private readonly ActivityLogService $activityLogs,
    ) {}

    /**
     * @return list<array<string, mixed>>
     */
    public function getPublishedForPublic(): array
    {
        return array_values(
            $this->testimonials->getPublished()
                ->map(fn (Testimonial $t): array => $this->serialize($t))
                ->all(),
        );
    }

    /**
     * @param  array<string, mixed>  $filters
     * @return LengthAwarePaginator<int, Testimonial>
     */
    public function paginateForAdmin(array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        return $this->testimonials->paginateForAdmin($filters, $perPage);
    }

    public function findById(string $id): ?Testimonial
    {
        return $this->testimonials->findById($id);
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data, AdminUser $admin, ?string $ipAddress = null): Testimonial
    {
        $created = $this->testimonials->create($data);

        $this->activityLogs->record(
            action: 'testimonial.created',
            description: "Added testimonial from {$created->name}.",
            subjectType: 'testimonial',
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
    public function update(Testimonial $testimonial, array $data, AdminUser $admin, ?string $ipAddress = null): Testimonial
    {
        $updated = $this->testimonials->update($testimonial, $data);

        $this->activityLogs->record(
            action: 'testimonial.updated',
            description: "Updated testimonial from {$updated->name}.",
            subjectType: 'testimonial',
            subjectId: (string) $updated->id,
            adminUserId: (string) $admin->getAuthIdentifier(),
            adminEmail: $admin->email,
            ipAddress: $ipAddress,
        );

        return $updated;
    }

    public function delete(Testimonial $testimonial, AdminUser $admin, ?string $ipAddress = null): bool
    {
        $id = (string) $testimonial->id;
        $name = $testimonial->name;
        $deleted = $this->testimonials->delete($testimonial);

        if ($deleted) {
            $this->activityLogs->record(
                action: 'testimonial.deleted',
                description: "Deleted testimonial from {$name}.",
                subjectType: 'testimonial',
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
    public function serialize(Testimonial $t): array
    {
        return [
            'id' => (string) $t->id,
            'name' => $t->name,
            'role_or_company' => $t->role_or_company,
            'course_title' => $t->course_title,
            'course_slug' => $t->course_slug,
            'feedback' => $t->feedback,
            'avatar_url' => $t->avatar_url,
            'is_published' => (bool) $t->is_published,
            'is_featured' => (bool) $t->is_featured,
            'sort_order' => (int) $t->sort_order,
            'created_at' => $t->created_at?->toIso8601String(),
        ];
    }
}
