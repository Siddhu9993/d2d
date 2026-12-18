<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SaveCourseRequest;
use App\Models\AdminUser;
use App\Models\Course;
use App\Models\Enquiry;
use App\Repositories\Contracts\CourseRepositoryInterface;
use App\Services\ActivityLogService;
use App\Services\CourseService;
use App\Support\ImageUpload;
use App\Support\PaginationPayload;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;
use MongoDB\BSON\ObjectId;

class AdminCourseController extends Controller
{
    public function __construct(
        private readonly CourseService $courses,
        private readonly CourseRepositoryInterface $courseRepository,
        private readonly ActivityLogService $activityLogs,
    ) {}

    public function index(Request $request): Response
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        Gate::forUser($admin)->authorize('viewAny', Course::class);

        $filters = [
            'search' => is_string($request->query('search')) ? trim($request->query('search')) : '',
            'category' => is_string($request->query('category')) ? trim($request->query('category')) : '',
            'difficulty' => is_string($request->query('difficulty')) ? trim($request->query('difficulty')) : '',
            'is_published' => $request->query('published', ''),
        ];

        $paginator = $this->courses->paginateForAdmin($filters, 15);
        $paginator->appends($request->query());

        $categories = $this->courseRepository
            ->allOrdered()
            ->pluck('category')
            ->filter(static fn (mixed $cat): bool => is_string($cat) && $cat !== '')
            ->unique()
            ->sort()
            ->values()
            ->all();

        return Inertia::render('admin/courses/index', [
            'courses' => PaginationPayload::from(
                $paginator,
                fn (Course $course): array => $this->courses->serialize($course),
            ),
            'filters' => [
                'search' => $filters['search'],
                'category' => $filters['category'],
                'difficulty' => $filters['difficulty'],
                'published' => is_string($filters['is_published']) ? $filters['is_published'] : '',
            ],
            'categories' => $categories,
            'counts' => $this->courses->dashboardCounts(),
        ]);
    }

    public function create(Request $request): Response
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        Gate::forUser($admin)->authorize('create', Course::class);

        return Inertia::render('admin/courses/form', [
            'course' => null,
            'nextSortOrder' => $this->courseRepository->allOrdered()->count() + 1,
        ]);
    }

    public function store(SaveCourseRequest $request): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        Gate::forUser($admin)->authorize('create', Course::class);

        $validated = $request->validated();
        $slug = (string) ($validated['slug'] ?? '');
        if ($slug === '' || $this->courseRepository->slugExists($slug)) {
            if ($request->filled('slug')) {
                throw ValidationException::withMessages([
                    'slug' => 'This course slug is already in use. Please choose another.',
                ]);
            }
            $slug = $this->courses->ensureUniqueSlug((string) $validated['title']);
        }

        $thumbnailUrl = $validated['thumbnail_url'] ?? null;
        $uploadedFile = $request->file('thumbnail_file');
        if ($uploadedFile instanceof UploadedFile) {
            $thumbnailUrl = ImageUpload::storePublicImage($uploadedFile, 'courses');
        }

        $course = $this->courses->createCourse([
            'title' => trim((string) $validated['title']),
            'slug' => $slug,
            'category' => trim((string) $validated['category']),
            'description' => trim((string) $validated['description']),
            'difficulty' => $validated['difficulty'],
            'technologies' => $validated['technologies'],
            'syllabus_summary' => $validated['syllabus_summary'],
            'learning_outcomes' => $validated['learning_outcomes'] ?? [],
            'prerequisites' => $validated['prerequisites'] ?? [],
            'duration' => isset($validated['duration']) && is_string($validated['duration']) && trim($validated['duration']) !== ''
                ? trim($validated['duration'])
                : null,
            'thumbnail_url' => $thumbnailUrl,
            'is_featured' => (bool) ($validated['is_featured'] ?? false),
            'is_published' => (bool) ($validated['is_published'] ?? false),
            'sort_order' => (int) $validated['sort_order'],
        ]);

        $this->activityLogs->record(
            action: 'course.created',
            description: "Created course \"{$course->title}\".",
            subjectType: 'course',
            subjectId: (string) $course->id,
            adminUserId: (string) $admin->getAuthIdentifier(),
            adminEmail: $admin->email,
            metadata: ['slug' => $course->slug, 'is_published' => $course->is_published],
            ipAddress: $request->ip(),
        );

        return redirect()
            ->route('admin.courses.index')
            ->with('status', "Course \"{$course->title}\" created successfully.");
    }

    public function edit(Request $request, string $id): Response
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        $course = $this->courses->findById($id);
        if ($course === null) {
            abort(404);
        }

        Gate::forUser($admin)->authorize('update', $course);

        return Inertia::render('admin/courses/form', [
            'course' => $this->courses->serialize($course),
            'nextSortOrder' => $course->sort_order,
        ]);
    }

    public function update(SaveCourseRequest $request, string $id): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        $course = $this->courses->findById($id);
        if ($course === null) {
            abort(404);
        }

        Gate::forUser($admin)->authorize('update', $course);

        $validated = $request->validated();
        $slug = (string) ($validated['slug'] ?? $course->slug);

        if ($this->courseRepository->slugExists($slug, (string) $course->id)) {
            throw ValidationException::withMessages([
                'slug' => 'This course slug is already used by another course.',
            ]);
        }

        $thumbnailUrl = $validated['thumbnail_url'] ?? $course->thumbnail_url;
        $uploadedFile = $request->file('thumbnail_file');
        if ($uploadedFile instanceof UploadedFile) {
            $previousThumbnail = $course->thumbnail_url;
            $thumbnailUrl = ImageUpload::storePublicImage($uploadedFile, 'courses');
            ImageUpload::deleteLocalUploadIfOwned($previousThumbnail);
        }

        $updated = $this->courses->updateCourse($course, [
            'title' => trim((string) $validated['title']),
            'slug' => $slug,
            'category' => trim((string) $validated['category']),
            'description' => trim((string) $validated['description']),
            'difficulty' => $validated['difficulty'],
            'technologies' => $validated['technologies'],
            'syllabus_summary' => $validated['syllabus_summary'],
            'learning_outcomes' => $validated['learning_outcomes'] ?? [],
            'prerequisites' => $validated['prerequisites'] ?? [],
            'duration' => isset($validated['duration']) && is_string($validated['duration']) && trim($validated['duration']) !== ''
                ? trim($validated['duration'])
                : null,
            'thumbnail_url' => $thumbnailUrl,
            'is_featured' => (bool) ($validated['is_featured'] ?? false),
            'is_published' => (bool) ($validated['is_published'] ?? false),
            'sort_order' => (int) $validated['sort_order'],
        ]);

        $this->activityLogs->record(
            action: 'course.updated',
            description: "Updated course \"{$updated->title}\".",
            subjectType: 'course',
            subjectId: (string) $updated->id,
            adminUserId: (string) $admin->getAuthIdentifier(),
            adminEmail: $admin->email,
            metadata: ['slug' => $updated->slug, 'is_published' => $updated->is_published],
            ipAddress: $request->ip(),
        );

        return redirect()
            ->route('admin.courses.index')
            ->with('status', "Course \"{$updated->title}\" updated successfully.");
    }

    public function togglePublish(Request $request, string $id): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        $course = $this->courses->findById($id);
        if ($course === null) {
            abort(404);
        }

        Gate::forUser($admin)->authorize('update', $course);

        $next = ! $course->is_published;
        $updated = $this->courses->updateCourse($course, ['is_published' => $next]);

        $this->activityLogs->record(
            action: $next ? 'course.published' : 'course.unpublished',
            description: ($next ? 'Published' : 'Unpublished')." course \"{$updated->title}\".",
            subjectType: 'course',
            subjectId: (string) $updated->id,
            adminUserId: (string) $admin->getAuthIdentifier(),
            adminEmail: $admin->email,
            ipAddress: $request->ip(),
        );

        return back()->with('status', $next ? 'Course published.' : 'Course unpublished.');
    }

    public function toggleFeatured(Request $request, string $id): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        $course = $this->courses->findById($id);
        if ($course === null) {
            abort(404);
        }

        Gate::forUser($admin)->authorize('update', $course);

        $next = ! $course->is_featured;
        $updated = $this->courses->updateCourse($course, ['is_featured' => $next]);

        $this->activityLogs->record(
            action: 'course.featured_toggled',
            description: ($next ? 'Marked' : 'Unmarked')." course \"{$updated->title}\" as featured.",
            subjectType: 'course',
            subjectId: (string) $updated->id,
            adminUserId: (string) $admin->getAuthIdentifier(),
            adminEmail: $admin->email,
            ipAddress: $request->ip(),
        );

        return back()->with('status', $next ? 'Course marked as featured.' : 'Course removed from featured.');
    }

    public function destroy(Request $request, string $id): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        $course = $this->courses->findById($id);
        if ($course === null) {
            abort(404);
        }

        Gate::forUser($admin)->authorize('delete', $course);

        $courseIdString = (string) $course->id;
        $hasEnquiries = Enquiry::query()
            ->where(function ($query) use ($courseIdString, $course): void {
                $query->where('course_id', $courseIdString)
                    ->orWhere('course_slug', $course->slug);

                if (preg_match('/^[a-f0-9]{24}$/i', $courseIdString) === 1) {
                    $query->orWhere('course_id', new ObjectId($courseIdString));
                }
            })
            ->exists();

        if ($hasEnquiries) {
            return back()->withErrors([
                'course' => 'Cannot delete a course that has associated student enquiries. Unpublish it instead.',
            ]);
        }

        $title = $course->title;
        $thumbnailUrl = $course->thumbnail_url;
        $this->courses->deleteCourse($course);
        ImageUpload::deleteLocalUploadIfOwned($thumbnailUrl);

        $this->activityLogs->record(
            action: 'course.deleted',
            description: "Deleted course \"{$title}\".",
            subjectType: 'course',
            subjectId: $id,
            adminUserId: (string) $admin->getAuthIdentifier(),
            adminEmail: $admin->email,
            ipAddress: $request->ip(),
        );

        return redirect()
            ->route('admin.courses.index')
            ->with('status', "Course \"{$title}\" deleted.");
    }
}
