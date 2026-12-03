<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use App\Models\AdminUser;
use App\Services\ActivityLogService;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class EnsureAdminAuthenticated
{
    public function __construct(
        private readonly ActivityLogService $activityLogs,
    ) {}

    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): Response  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $guard = Auth::guard('admin');

        if (! $guard->check()) {
            if ($request->expectsJson() && ! $request->header('X-Inertia')) {
                return response()->json([
                    'message' => 'Unauthenticated.',
                ], Response::HTTP_UNAUTHORIZED);
            }

            return redirect()->guest(route('admin.login'));
        }

        $admin = $guard->user();

        if (! $admin instanceof AdminUser || ! $admin->isAdmin()) {
            $adminId = $admin instanceof AdminUser ? (string) $admin->getAuthIdentifier() : null;
            $adminEmail = $admin instanceof AdminUser ? $admin->email : null;

            $guard->logout();

            if ($request->hasSession()) {
                $request->session()->invalidate();
                $request->session()->regenerateToken();
            }

            $this->activityLogs->record(
                action: 'admin.access.denied_inactive',
                description: 'Blocked admin request because account is inactive or unauthorized.',
                subjectType: AdminUser::class,
                subjectId: $adminId,
                adminUserId: $adminId,
                adminEmail: $adminEmail,
                ipAddress: $request->ip(),
            );

            if ($request->expectsJson() && ! $request->header('X-Inertia')) {
                return response()->json([
                    'message' => 'This administrator account is inactive or unauthorized.',
                ], Response::HTTP_FORBIDDEN);
            }

            return response(
                'This administrator account is inactive or unauthorized.',
                Response::HTTP_FORBIDDEN,
            );
        }

        return $next($request);
    }
}
