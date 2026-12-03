<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\TwoFactorChallengeRequest;
use App\Services\AdminAuthService;
use App\Services\AdminTwoFactorService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminTwoFactorChallengeController extends Controller
{
    public function __construct(
        private readonly AdminAuthService $authService,
        private readonly AdminTwoFactorService $twoFactor,
    ) {}

    public function show(Request $request): Response|RedirectResponse
    {
        $admin = $this->authService->getPendingTwoFactorAdmin($request);

        if ($admin === null) {
            return redirect()
                ->route('admin.login')
                ->withErrors([
                    'email' => 'Your verification session has expired. Please sign in again.',
                ]);
        }

        return Inertia::render('admin/auth/two-factor-challenge', [
            'email' => $admin->email,
        ]);
    }

    public function verify(TwoFactorChallengeRequest $request): RedirectResponse
    {
        $admin = $this->authService->getPendingTwoFactorAdmin($request);

        if ($admin === null) {
            return redirect()
                ->route('admin.login')
                ->withErrors([
                    'email' => 'Your verification session has expired. Please sign in again.',
                ]);
        }

        $validated = $request->validated();
        $code = isset($validated['code']) && is_string($validated['code']) ? $validated['code'] : null;
        $recoveryCode = isset($validated['recovery_code']) && is_string($validated['recovery_code'])
            ? $validated['recovery_code']
            : null;

        $method = $this->twoFactor->verifyChallenge(
            admin: $admin,
            code: $code,
            recoveryCode: $recoveryCode,
            ipAddress: $request->ip(),
        );

        if ($method === false) {
            $errorField = trim((string) $recoveryCode) !== '' && trim((string) $code) === ''
                ? 'recovery_code'
                : 'code';

            return back()->withErrors([
                $errorField => 'The provided two-factor verification code is invalid.',
            ]);
        }

        $remember = (bool) $request->session()->get(AdminAuthService::SESSION_PENDING_REMEMBER, false);
        $this->authService->completeLogin($admin, $remember, $request, 'password+'.$method);

        return redirect()->intended(route('admin.dashboard'));
    }
}
