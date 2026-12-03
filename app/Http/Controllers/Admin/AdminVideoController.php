<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SaveVideoRequest;
use App\Models\AdminUser;
use App\Models\YoutubeVideo;
use App\Repositories\Contracts\YoutubeVideoRepositoryInterface;
use App\Services\ActivityLogService;
use App\Services\YouTubeService;
use App\Support\PaginationPayload;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminVideoController extends Controller
{
    public function __construct(
        private readonly YouTubeService $videos,
        private readonly YoutubeVideoRepositoryInterface $videoRepository,
        private readonly ActivityLogService $activityLogs,
    ) {}

    public function index(Request $request): Response
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        Gate::forUser($admin)->authorize('viewAny', YoutubeVideo::class);

        $filters = [
            'search' => is_string($request->query('search')) ? trim($request->query('search')) : '',
            'category' => is_string($request->query('category')) ? trim($request->query('category')) : '',
            'is_visible' => $request->query('visible', ''),
        ];

        $paginator = $this->videos->paginateForAdmin($filters, 15);
        $paginator->appends($request->query());

        $categories = $this->videoRepository
            ->allOrdered()
            ->pluck('category')
            ->filter(static fn (mixed $cat): bool => is_string($cat) && $cat !== '')
            ->unique()
            ->sort()
            ->values()
            ->all();

        return Inertia::render('admin/videos/index', [
            'videos' => PaginationPayload::from(
                $paginator,
                fn (YoutubeVideo $video): array => $this->videos->serialize($video),
            ),
            'filters' => [
                'search' => $filters['search'],
                'category' => $filters['category'],
                'visible' => is_string($filters['is_visible']) ? $filters['is_visible'] : '',
            ],
            'categories' => $categories,
            'counts' => $this->videos->dashboardCounts(),
        ]);
    }

    public function create(Request $request): Response
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        Gate::forUser($admin)->authorize('create', YoutubeVideo::class);

        return Inertia::render('admin/videos/form', [
            'video' => null,
            'nextSortOrder' => $this->videoRepository->allOrdered()->count() + 1,
        ]);
    }

    public function store(SaveVideoRequest $request): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        Gate::forUser($admin)->authorize('create', YoutubeVideo::class);

        $validated = $request->validated();

        $video = $this->videos->createVideo([
            'title' => trim((string) $validated['title']),
            'description' => trim((string) $validated['description']),
            'youtube_url' => (string) $validated['youtube_url'],
            'category' => trim((string) $validated['category']),
            'thumbnail_url' => isset($validated['thumbnail_url']) && is_string($validated['thumbnail_url'])
                ? $validated['thumbnail_url']
                : null,
            'is_featured' => (bool) ($validated['is_featured'] ?? false),
            'is_visible' => (bool) ($validated['is_visible'] ?? false),
            'sort_order' => (int) $validated['sort_order'],
        ]);

        $this->activityLogs->record(
            action: 'video.created',
            description: "Added YouTube video \"{$video->title}\".",
            subjectType: 'youtube_video',
            subjectId: (string) $video->id,
            adminUserId: (string) $admin->getAuthIdentifier(),
            adminEmail: $admin->email,
            metadata: ['youtube_id' => $video->youtube_id, 'is_visible' => $video->is_visible],
            ipAddress: $request->ip(),
        );

        return redirect()
            ->route('admin.videos.index')
            ->with('status', "Video \"{$video->title}\" added successfully.");
    }

    public function edit(Request $request, string $id): Response
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        $video = $this->videos->findById($id);
        if ($video === null) {
            abort(404);
        }

        Gate::forUser($admin)->authorize('update', $video);

        return Inertia::render('admin/videos/form', [
            'video' => $this->videos->serialize($video),
            'nextSortOrder' => $video->sort_order,
        ]);
    }

    public function update(SaveVideoRequest $request, string $id): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        $video = $this->videos->findById($id);
        if ($video === null) {
            abort(404);
        }

        Gate::forUser($admin)->authorize('update', $video);

        $validated = $request->validated();

        $updated = $this->videos->updateVideo($video, [
            'title' => trim((string) $validated['title']),
            'description' => trim((string) $validated['description']),
            'youtube_url' => (string) $validated['youtube_url'],
            'category' => trim((string) $validated['category']),
            'thumbnail_url' => isset($validated['thumbnail_url']) && is_string($validated['thumbnail_url'])
                ? $validated['thumbnail_url']
                : null,
            'is_featured' => (bool) ($validated['is_featured'] ?? false),
            'is_visible' => (bool) ($validated['is_visible'] ?? false),
            'sort_order' => (int) $validated['sort_order'],
        ]);

        $this->activityLogs->record(
            action: 'video.updated',
            description: "Updated YouTube video \"{$updated->title}\".",
            subjectType: 'youtube_video',
            subjectId: (string) $updated->id,
            adminUserId: (string) $admin->getAuthIdentifier(),
            adminEmail: $admin->email,
            metadata: ['youtube_id' => $updated->youtube_id, 'is_visible' => $updated->is_visible],
            ipAddress: $request->ip(),
        );

        return redirect()
            ->route('admin.videos.index')
            ->with('status', "Video \"{$updated->title}\" updated successfully.");
    }

    public function toggleVisibility(Request $request, string $id): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        $video = $this->videos->findById($id);
        if ($video === null) {
            abort(404);
        }

        Gate::forUser($admin)->authorize('update', $video);

        $next = ! $video->is_visible;
        $updated = $this->videos->updateVideo($video, ['is_visible' => $next]);

        $this->activityLogs->record(
            action: 'video.visibility_toggled',
            description: ($next ? 'Made' : 'Hid')." YouTube video \"{$updated->title}\" ".($next ? 'visible' : 'from public view').'.',
            subjectType: 'youtube_video',
            subjectId: (string) $updated->id,
            adminUserId: (string) $admin->getAuthIdentifier(),
            adminEmail: $admin->email,
            ipAddress: $request->ip(),
        );

        return back()->with('status', $next ? 'Video is now visible publicly.' : 'Video hidden from public view.');
    }

    public function toggleFeatured(Request $request, string $id): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        $video = $this->videos->findById($id);
        if ($video === null) {
            abort(404);
        }

        Gate::forUser($admin)->authorize('update', $video);

        $next = ! $video->is_featured;
        $updated = $this->videos->updateVideo($video, ['is_featured' => $next]);

        $this->activityLogs->record(
            action: 'video.featured_toggled',
            description: ($next ? 'Marked' : 'Unmarked')." YouTube video \"{$updated->title}\" as featured.",
            subjectType: 'youtube_video',
            subjectId: (string) $updated->id,
            adminUserId: (string) $admin->getAuthIdentifier(),
            adminEmail: $admin->email,
            ipAddress: $request->ip(),
        );

        return back()->with('status', $next ? 'Video marked as featured.' : 'Video removed from featured.');
    }

    public function destroy(Request $request, string $id): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        $video = $this->videos->findById($id);
        if ($video === null) {
            abort(404);
        }

        Gate::forUser($admin)->authorize('delete', $video);

        $title = $video->title;
        $this->videos->deleteVideo($video);

        $this->activityLogs->record(
            action: 'video.deleted',
            description: "Deleted YouTube video \"{$title}\".",
            subjectType: 'youtube_video',
            subjectId: $id,
            adminUserId: (string) $admin->getAuthIdentifier(),
            adminEmail: $admin->email,
            ipAddress: $request->ip(),
        );

        return redirect()
            ->route('admin.videos.index')
            ->with('status', "Video \"{$title}\" removed.");
    }
}
