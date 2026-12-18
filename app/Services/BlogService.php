<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\AdminUser;
use App\Models\BlogPost;
use App\Repositories\Contracts\BlogPostRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Str;

class BlogService
{
    public function __construct(
        private readonly BlogPostRepositoryInterface $posts,
        private readonly ActivityLogService $activityLogs,
    ) {}

    /**
     * @return list<array<string, mixed>>
     */
    public function getPublishedForPublic(): array
    {
        return array_values(
            $this->posts->getPublished()
                ->map(fn (BlogPost $post): array => $this->serialize($post))
                ->all(),
        );
    }

    /**
     * @return array<string, mixed>|null
     */
    public function getPublishedBySlug(string $slug): ?array
    {
        $post = $this->posts->findPublishedBySlug($slug);

        return $post !== null ? $this->serialize($post) : null;
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function getRelatedForPublic(string $excludeSlug, string $category, int $limit = 3): array
    {
        return array_values(
            $this->posts->getRelatedPublished($excludeSlug, $category, $limit)
                ->map(fn (BlogPost $post): array => $this->serialize($post))
                ->all(),
        );
    }

    /**
     * @param  array<string, mixed>  $filters
     * @return LengthAwarePaginator<int, BlogPost>
     */
    public function paginateForAdmin(array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        return $this->posts->paginateForAdmin($filters, $perPage);
    }

    public function findById(string $id): ?BlogPost
    {
        return $this->posts->findById($id);
    }

    public function uniqueSlug(string $titleOrSlug, ?string $ignoreId = null): string
    {
        $base = Str::slug($titleOrSlug);
        $base = $base !== '' ? $base : 'article';
        $candidate = $base;
        $counter = 2;

        while ($this->posts->slugExists($candidate, $ignoreId)) {
            $candidate = "{$base}-{$counter}";
            $counter++;
        }

        return $candidate;
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data, AdminUser $admin, ?string $ipAddress = null): BlogPost
    {
        $wordCount = str_word_count(strip_tags((string) ($data['content'] ?? '')));
        $data['reading_time_minutes'] = max(1, (int) ceil($wordCount / 200));

        if (($data['is_published'] ?? false) && empty($data['published_at'])) {
            $data['published_at'] = now();
        }

        $created = $this->posts->create($data);

        $this->activityLogs->record(
            action: 'blog.created',
            description: "Created blog article: {$created->title}",
            subjectType: 'blog_post',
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
    public function update(BlogPost $post, array $data, AdminUser $admin, ?string $ipAddress = null): BlogPost
    {
        if (isset($data['content'])) {
            $wordCount = str_word_count(strip_tags((string) $data['content']));
            $data['reading_time_minutes'] = max(1, (int) ceil($wordCount / 200));
        }

        if (($data['is_published'] ?? false) && $post->published_at === null) {
            $data['published_at'] = now();
        }

        $updated = $this->posts->update($post, $data);

        $this->activityLogs->record(
            action: 'blog.updated',
            description: "Updated blog article: {$updated->title}",
            subjectType: 'blog_post',
            subjectId: (string) $updated->id,
            adminUserId: (string) $admin->getAuthIdentifier(),
            adminEmail: $admin->email,
            ipAddress: $ipAddress,
        );

        return $updated;
    }

    public function delete(BlogPost $post, AdminUser $admin, ?string $ipAddress = null): bool
    {
        $id = (string) $post->id;
        $title = $post->title;
        $deleted = $this->posts->delete($post);

        if ($deleted) {
            $this->activityLogs->record(
                action: 'blog.deleted',
                description: "Deleted blog article: {$title}",
                subjectType: 'blog_post',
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
    public function serialize(BlogPost $post): array
    {
        return [
            'id' => (string) $post->id,
            'title' => $post->title,
            'slug' => $post->slug,
            'excerpt' => $post->excerpt,
            'content' => $post->content,
            'category' => $post->category,
            'tags' => array_values($post->tags),
            'featured_image_url' => $post->featured_image_url,
            'author_name' => $post->author_name,
            'reading_time_minutes' => (int) ($post->reading_time_minutes ?: 3),
            'is_featured' => (bool) $post->is_featured,
            'is_published' => (bool) $post->is_published,
            'seo_title' => $post->seo_title,
            'seo_description' => $post->seo_description,
            'published_at' => $post->published_at?->toIso8601String() ?? $post->created_at?->toIso8601String(),
            'created_at' => $post->created_at?->toIso8601String(),
            'updated_at' => $post->updated_at?->toIso8601String(),
        ];
    }
}
