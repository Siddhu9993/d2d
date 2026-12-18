<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AdminUser;
use App\Models\ContactMessage;
use App\Services\ContactMessageService;
use App\Support\PaginationPayload;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AdminContactMessageController extends Controller
{
    public function __construct(
        private readonly ContactMessageService $messages,
    ) {}

    public function index(Request $request): Response
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser && $admin->isAdmin());

        $filters = [
            'search' => is_string($request->query('search')) ? trim($request->query('search')) : '',
            'status' => is_string($request->query('status')) ? trim($request->query('status')) : '',
        ];

        $paginator = $this->messages->paginateForAdmin($filters, 15);
        $paginator->appends($request->query());

        return Inertia::render('admin/messages/index', [
            'messages' => PaginationPayload::from(
                $paginator,
                fn (ContactMessage $m): array => $this->messages->serialize($m),
            ),
            'filters' => $filters,
            'statusCounts' => $this->messages->statusCounts(),
        ]);
    }

    public function updateStatus(Request $request, string $id): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser && $admin->isAdmin());

        $message = $this->messages->findById($id);
        abort_if($message === null, 404);

        $validated = $request->validate([
            'status' => ['required', 'string', Rule::in(ContactMessage::STATUSES)],
        ]);

        $this->messages->updateStatus($message, (string) $validated['status'], $admin, $request->ip());

        return back()->with('status', 'Message status updated.');
    }

    public function destroy(Request $request, string $id): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser && $admin->isAdmin());

        $message = $this->messages->findById($id);
        abort_if($message === null, 404);

        $this->messages->delete($message, $admin, $request->ip());

        return back()->with('status', 'Message deleted.');
    }
}
