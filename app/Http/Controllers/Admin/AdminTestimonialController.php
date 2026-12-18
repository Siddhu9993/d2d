<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AdminUser;
use App\Models\Testimonial;
use App\Services\TestimonialService;
use App\Support\ImageUpload;
use App\Support\PaginationPayload;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Inertia\Inertia;
use Inertia\Response;

class AdminTestimonialController extends Controller
{
    public function __construct(
        private readonly TestimonialService $testimonials,
    ) {}

    public function index(Request $request): Response
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser && $admin->isAdmin());

        $filters = [
            'search' => is_string($request->query('search')) ? trim($request->query('search')) : '',
        ];

        $paginator = $this->testimonials->paginateForAdmin($filters, 15);
        $paginator->appends($request->query());

        return Inertia::render('admin/testimonials/index', [
            'testimonials' => PaginationPayload::from(
                $paginator,
                fn (Testimonial $t): array => $this->testimonials->serialize($t),
            ),
            'filters' => $filters,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser && $admin->isAdmin());

        $validated = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:120'],
            'role_or_company' => ['nullable', 'string', 'max:120'],
            'course_title' => ['nullable', 'string', 'max:120'],
            'course_slug' => ['nullable', 'string', 'max:120'],
            'feedback' => ['required', 'string', 'min:10', 'max:1200'],
            'avatar_url' => ['nullable', 'url', 'max:500'],
            'avatar_file' => ['nullable', 'image', 'max:2048'],
            'is_published' => ['boolean'],
            'is_featured' => ['boolean'],
            'sort_order' => ['integer', 'min:0', 'max:1000'],
        ]);

        $avatarUrl = $validated['avatar_url'] ?? null;
        $uploaded = $request->file('avatar_file');
        if ($uploaded instanceof UploadedFile) {
            $avatarUrl = ImageUpload::storePublicImage($uploaded, 'testimonials');
        }

        $this->testimonials->create([
            'name' => trim((string) $validated['name']),
            'role_or_company' => $validated['role_or_company'] ?? null,
            'course_title' => $validated['course_title'] ?? null,
            'course_slug' => $validated['course_slug'] ?? null,
            'feedback' => trim((string) $validated['feedback']),
            'avatar_url' => $avatarUrl,
            'is_published' => (bool) ($validated['is_published'] ?? true),
            'is_featured' => (bool) ($validated['is_featured'] ?? false),
            'sort_order' => (int) ($validated['sort_order'] ?? 0),
        ], $admin, $request->ip());

        return back()->with('status', 'Testimonial added successfully.');
    }

    public function update(Request $request, string $id): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser && $admin->isAdmin());

        $testimonial = $this->testimonials->findById($id);
        abort_if($testimonial === null, 404);

        $validated = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:120'],
            'role_or_company' => ['nullable', 'string', 'max:120'],
            'course_title' => ['nullable', 'string', 'max:120'],
            'course_slug' => ['nullable', 'string', 'max:120'],
            'feedback' => ['required', 'string', 'min:10', 'max:1200'],
            'avatar_url' => ['nullable', 'url', 'max:500'],
            'avatar_file' => ['nullable', 'image', 'max:2048'],
            'is_published' => ['boolean'],
            'is_featured' => ['boolean'],
            'sort_order' => ['integer', 'min:0', 'max:1000'],
        ]);

        $avatarUrl = $validated['avatar_url'] ?? $testimonial->avatar_url;
        $uploaded = $request->file('avatar_file');
        if ($uploaded instanceof UploadedFile) {
            ImageUpload::deleteLocalUploadIfOwned($testimonial->avatar_url);
            $avatarUrl = ImageUpload::storePublicImage($uploaded, 'testimonials');
        }

        $this->testimonials->update($testimonial, [
            'name' => trim((string) $validated['name']),
            'role_or_company' => $validated['role_or_company'] ?? null,
            'course_title' => $validated['course_title'] ?? null,
            'course_slug' => $validated['course_slug'] ?? null,
            'feedback' => trim((string) $validated['feedback']),
            'avatar_url' => $avatarUrl,
            'is_published' => (bool) ($validated['is_published'] ?? false),
            'is_featured' => (bool) ($validated['is_featured'] ?? false),
            'sort_order' => (int) ($validated['sort_order'] ?? 0),
        ], $admin, $request->ip());

        return back()->with('status', 'Testimonial updated successfully.');
    }

    public function destroy(Request $request, string $id): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser && $admin->isAdmin());

        $testimonial = $this->testimonials->findById($id);
        abort_if($testimonial === null, 404);

        ImageUpload::deleteLocalUploadIfOwned($testimonial->avatar_url);
        $this->testimonials->delete($testimonial, $admin, $request->ip());

        return back()->with('status', 'Testimonial deleted.');
    }
}
