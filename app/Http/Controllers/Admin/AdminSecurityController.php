<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ConfirmTwoFactorRequest;
use App\Http\Requests\Admin\DisableTwoFactorRequest;
use App\Models\ActivityLog;
use App\Models\AdminUser;
use App\Services\ActivityLogService;
use App\Services\AdminTwoFactorService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminSecurityController extends Controller
{
    public function __construct(
        private readonly AdminTwoFactorService $twoFactor,
        private readonly ActivityLogService $activityLogs,
    ) {}

    public function index(Request $request): Response
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        $recentLogs = $this->activityLogs
            ->recent(15)
            ->map(static fn (ActivityLog $log): array => [
                'id' => (string) $log->getKey(),
                'action' => $log->action,
                'description' => $log->description,
                'admin_email' => $log->admin_email,
                'ip_address' => $log->ip_address,
                'created_at' => $log->created_at?->toIso8601String(),
            ])
            ->values()
            ->all();

        return Inertia::render('admin/security', [
            'twoFactorEnabled' => $admin->hasTwoFactorEnabled(),
            'twoFactorConfirmedAt' => $admin->two_factor_confirmed_at?->toIso8601String(),
            'pendingSetup' => $this->twoFactor->getPendingEnrollmentPayload($admin),
            'remainingRecoveryCodes' => $admin->hasTwoFactorEnabled()
                ? $this->twoFactor->remainingRecoveryCodesCount($admin)
                : 0,
            'recoveryCodes' => $request->session()->get('recovery_codes'),
            'recentLogs' => $recentLogs,
        ]);
    }

    public function storeTwoFactor(Request $request): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        if ($admin->hasTwoFactorEnabled()) {
            return redirect()
                ->route('admin.security')
                ->with('status', 'Two-factor authentication is already active on this account.');
        }

        $this->twoFactor->beginEnrollment($admin);

        return redirect()
            ->route('admin.security')
            ->with('status', 'Scan the QR code with your authenticator app and enter a 6-digit code to activate 2FA.');
    }

    public function cancelTwoFactor(Request $request): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        $this->twoFactor->cancelPendingEnrollment($admin);

        return redirect()
            ->route('admin.security')
            ->with('status', 'Pending two-factor enrollment setup was cleared.');
    }

    public function confirmTwoFactor(ConfirmTwoFactorRequest $request): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        if (! $admin->hasPendingTwoFactorSetup()) {
            return redirect()
                ->route('admin.security')
                ->withErrors([
                    'code' => 'Start two-factor setup first before confirming a verification code.',
                ]);
        }

        $recoveryCodes = $this->twoFactor->confirmEnrollment(
            admin: $admin,
            code: (string) $request->validated('code'),
            ipAddress: $request->ip(),
        );

        if ($recoveryCodes === null) {
            return back()->withErrors([
                'code' => 'The provided 6-digit authenticator code is invalid. Please try again.',
            ]);
        }

        return redirect()
            ->route('admin.security')
            ->with('recovery_codes', $recoveryCodes)
            ->with('status', 'Two-factor authentication is now enabled. Save your recovery codes securely.');
    }

    public function regenerateRecoveryCodes(Request $request): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        if (! $admin->hasTwoFactorEnabled()) {
            return redirect()
                ->route('admin.security')
                ->withErrors([
                    'code' => 'Enable two-factor authentication before regenerating recovery codes.',
                ]);
        }

        $recoveryCodes = $this->twoFactor->regenerateRecoveryCodes($admin, $request->ip());

        return redirect()
            ->route('admin.security')
            ->with('recovery_codes', $recoveryCodes)
            ->with('status', 'New single-use recovery codes generated. Previous codes are no longer valid.');
    }

    public function destroyTwoFactor(DisableTwoFactorRequest $request): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        if (! $admin->hasTwoFactorEnabled()) {
            return redirect()
                ->route('admin.security')
                ->with('status', 'Two-factor authentication is already disabled.');
        }

        $disabled = $this->twoFactor->disable(
            admin: $admin,
            code: (string) $request->validated('code'),
            ipAddress: $request->ip(),
        );

        if (! $disabled) {
            return back()->withErrors([
                'code' => 'The provided authenticator or recovery code is invalid.',
            ]);
        }

        return redirect()
            ->route('admin.security')
            ->with('status', 'Two-factor authentication has been disabled.');
    }
}
