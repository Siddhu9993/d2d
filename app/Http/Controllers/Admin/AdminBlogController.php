<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AdminUser;
use App\Models\BlogPost;
use App\Services\BlogService;
use App\Support\ImageUpload;
use App\Support\PaginationPayload;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Inertia\Inertia;
use Inertia\Response;

class AdminBlogController extends Controller
{
    public function __construct(
        private readonly BlogService $blog,
    ) {}

    public function index(Request $request): Response
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser && $admin->isAdmin());

        $filters = [
            'search' => is_string($request->query('search')) ? trim($request->query('search')) : '',
            'category' => is_string($request->query('category')) ? trim($request->query('category')) : '',
        ];

        $paginator = $this->blog->paginateForAdmin($filters, 15);
        $paginator->appends($request->query());

        return Inertia::render('admin/blog/index', [
            'posts' => PaginationPayload::from(
                $paginator,
                fn (BlogPost $post): array => $this->blog->serialize($post),
            ),
            'filters' => $filters,
        ]);
    }

    public function create(Request $request): Response
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser && $admin->isAdmin());

        return Inertia::render('admin/blog/form', [
            'post' => null,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser && $admin->isAdmin());

        $validated = $request->validate([
            'title' => ['required', 'string', 'min:3', 'max:180'],
            'slug' => ['nullable', 'string', 'max:180'],
            'excerpt' => ['required', 'string', 'min:10', 'max:400'],
            'content' => ['required', 'string', 'min:30'],
            'category' => ['required', 'string', 'max:80'],
            'tags' => ['nullable', 'array'],
            'tags.*' => ['string', 'max:40'],
            'featured_image_url' => ['nullable', 'url', 'max:500'],
            'featured_image_file' => ['nullable', 'image', 'max:2048'],
            'author_name' => ['nullable', 'string', 'max:120'],
            'is_featured' => ['boolean'],
            'is_published' => ['boolean'],
            'seo_title' => ['nullable', 'string', 'max:180'],
            'seo_description' => ['nullable', 'string', 'max:320'],
        ]);

        $slug = $this->blog->uniqueSlug((string) ($validated['slug'] ?: $validated['title']));
        $imageUrl = $validated['featured_image_url'] ?? null;
        $uploaded = $request->file('featured_image_file');
        if ($uploaded instanceof UploadedFile) {
            $imageUrl = ImageUpload::storePublicImage($uploaded, 'blog');
        }

        $this->blog->create([
            'title' => trim((string) $validated['title']),
            'slug' => $slug,
            'excerpt' => trim((string) $validated['excerpt']),
            'content' => trim((string) $validated['content']),
            'category' => trim((string) $validated['category']),
            'tags' => array_values(array_filter(array_map('trim', $validated['tags'] ?? []))),
            'featured_image_url' => $imageUrl,
            'author_name' => trim((string) ($validated['author_name'] ?? $admin->name)) ?: 'Siddhesh Thorat',
            'is_featured' => (bool) ($validated['is_featured'] ?? false),
            'is_published' => (bool) ($validated['is_published'] ?? false),
            'seo_title' => $validated['seo_title'] ?? null,
            'seo_description' => $validated['seo_description'] ?? null,
        ], $admin, $request->ip());

        return redirect()->route('admin.blog.index')->with('status', 'Blog article created successfully.');
    }

    public function edit(Request $request, string $id): Response
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser && $admin->isAdmin());

        $post = $this->blog->findById($id);
        abort_if($post === null, 404);

        return Inertia::render('admin/blog/form', [
            'post' => $this->blog->serialize($post),
        ]);
    }

    public function update(Request $request, string $id): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser && $admin->isAdmin());

        $post = $this->blog->findById($id);
        abort_if($post === null, 404);

        $validated = $request->validate([
            'title' => ['required', 'string', 'min:3', 'max:180'],
            'slug' => ['nullable', 'string', 'max:180'],
            'excerpt' => ['required', 'string', 'min:10', 'max:400'],
            'content' => ['required', 'string', 'min:30'],
            'category' => ['required', 'string', 'max:80'],
            'tags' => ['nullable', 'array'],
            'tags.*' => ['string', 'max:40'],
            'featured_image_url' => ['nullable', 'url', 'max:500'],
            'featured_image_file' => ['nullable', 'image', 'max:2048'],
            'author_name' => ['nullable', 'string', 'max:120'],
            'is_featured' => ['boolean'],
            'is_published' => ['boolean'],
            'seo_title' => ['nullable', 'string', 'max:180'],
            'seo_description' => ['nullable', 'string', 'max:320'],
        ]);

        $slug = $this->blog->uniqueSlug((string) ($validated['slug'] ?: $validated['title']), (string) $post->id);
        $imageUrl = $validated['featured_image_url'] ?? $post->featured_image_url;
        $uploaded = $request->file('featured_image_file');
        if ($uploaded instanceof UploadedFile) {
            ImageUpload::deleteLocalUploadIfOwned($post->featured_image_url);
            $imageUrl = ImageUpload::storePublicImage($uploaded, 'blog');
        }

        $this->blog->update($post, [
            'title' => trim((string) $validated['title']),
            'slug' => $slug,
            'excerpt' => trim((string) $validated['excerpt']),
            'content' => trim((string) $validated['content']),
            'category' => trim((string) $validated['category']),
            'tags' => array_values(array_filter(array_map('trim', $validated['tags'] ?? []))),
            'featured_image_url' => $imageUrl,
            'author_name' => trim((string) ($validated['author_name'] ?? $post->author_name)) ?: 'Siddhesh Thorat',
            'is_featured' => (bool) ($validated['is_featured'] ?? false),
            'is_published' => (bool) ($validated['is_published'] ?? false),
            'seo_title' => $validated['seo_title'] ?? null,
            'seo_description' => $validated['seo_description'] ?? null,
        ], $admin, $request->ip());

        return redirect()->route('admin.blog.index')->with('status', 'Blog article updated successfully.');
    }

    public function destroy(Request $request, string $id): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser && $admin->isAdmin());

        $post = $this->blog->findById($id);
        abort_if($post === null, 404);

        ImageUpload::deleteLocalUploadIfOwned($post->featured_image_url);
        $this->blog->delete($post, $admin, $request->ip());

        return redirect()->route('admin.blog.index')->with('status', 'Blog article deleted.');
    }
}
