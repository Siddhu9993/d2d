<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\AdminLoginRequest;
use App\Services\AdminAuthService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminAuthController extends Controller
{
    public function __construct(
        private readonly AdminAuthService $authService,
    ) {}

    public function showLogin(Request $request): Response
    {
        return Inertia::render('admin/auth/login', [
            'status' => $request->session()->get('status'),
        ]);
    }

    public function login(AdminLoginRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        $result = $this->authService->attemptCredentials(
            email: (string) $validated['email'],
            password: (string) $validated['password'],
            remember: (bool) ($validated['remember'] ?? false),
            request: $request,
        );

        return match ($result['status']) {
            'authenticated' => redirect()->intended(route('admin.dashboard')),
            'two_factor_required' => redirect()->route('admin.two-factor.challenge'),
            'inactive' => back()
                ->withErrors([
                    'email' => 'This administrator account is currently inactive.',
                ])
                ->onlyInput('email'),
            default => back()
                ->withErrors([
                    'email' => 'The provided credentials do not match our administrator records.',
                ])
                ->onlyInput('email'),
        };
    }

    public function logout(Request $request): RedirectResponse
    {
        $this->authService->logout($request);

        return redirect()
            ->route('admin.login')
            ->with('status', 'You have been securely signed out.');
    }
}
