<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AdminUser;
use App\Models\Faq;
use App\Services\FaqService;
use App\Support\PaginationPayload;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminFaqController extends Controller
{
    public function __construct(
        private readonly FaqService $faqs,
    ) {}

    public function index(Request $request): Response
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser && $admin->isAdmin());

        $filters = [
            'search' => is_string($request->query('search')) ? trim($request->query('search')) : '',
            'category' => is_string($request->query('category')) ? trim($request->query('category')) : '',
        ];

        $paginator = $this->faqs->paginateForAdmin($filters, 20);
        $paginator->appends($request->query());

        return Inertia::render('admin/faqs/index', [
            'faqs' => PaginationPayload::from(
                $paginator,
                fn (Faq $faq): array => $this->faqs->serialize($faq),
            ),
            'filters' => $filters,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser && $admin->isAdmin());

        $validated = $request->validate([
            'question' => ['required', 'string', 'min:5', 'max:240'],
            'answer' => ['required', 'string', 'min:5', 'max:2000'],
            'category' => ['required', 'string', 'max:80'],
            'is_published' => ['boolean'],
            'sort_order' => ['integer', 'min:0', 'max:1000'],
        ]);

        $this->faqs->create([
            'question' => trim((string) $validated['question']),
            'answer' => trim((string) $validated['answer']),
            'category' => trim((string) $validated['category']),
            'is_published' => (bool) ($validated['is_published'] ?? true),
            'sort_order' => (int) ($validated['sort_order'] ?? 0),
        ], $admin, $request->ip());

        return back()->with('status', 'FAQ created successfully.');
    }

    public function update(Request $request, string $id): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser && $admin->isAdmin());

        $faq = $this->faqs->findById($id);
        abort_if($faq === null, 404);

        $validated = $request->validate([
            'question' => ['required', 'string', 'min:5', 'max:240'],
            'answer' => ['required', 'string', 'min:5', 'max:2000'],
            'category' => ['required', 'string', 'max:80'],
            'is_published' => ['boolean'],
            'sort_order' => ['integer', 'min:0', 'max:1000'],
        ]);

        $this->faqs->update($faq, [
            'question' => trim((string) $validated['question']),
            'answer' => trim((string) $validated['answer']),
            'category' => trim((string) $validated['category']),
            'is_published' => (bool) ($validated['is_published'] ?? false),
            'sort_order' => (int) ($validated['sort_order'] ?? 0),
        ], $admin, $request->ip());

        return back()->with('status', 'FAQ updated successfully.');
    }

    public function destroy(Request $request, string $id): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser && $admin->isAdmin());

        $faq = $this->faqs->findById($id);
        abort_if($faq === null, 404);

        $this->faqs->delete($faq, $admin, $request->ip());

        return back()->with('status', 'FAQ deleted.');
    }
}
