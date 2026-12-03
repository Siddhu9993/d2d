<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\AdminUser;
use App\Repositories\Contracts\AdminUserRepositoryInterface;
use Carbon\CarbonImmutable;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class AdminAuthService
{
    public const SESSION_PENDING_ID = 'admin_auth.login_id';

    public const SESSION_PENDING_REMEMBER = 'admin_auth.remember';

    public const SESSION_PENDING_EXPIRES_AT = 'admin_auth.expires_at';

    private const PENDING_TTL_MINUTES = 10;

    public function __construct(
        private readonly AdminUserRepositoryInterface $adminUsers,
        private readonly ActivityLogService $activityLogs,
    ) {}

    /**
     * Verify email/password credentials and either log in directly or stage a 2FA challenge.
     *
     * @return array{status: 'authenticated'|'two_factor_required'|'invalid_credentials'|'inactive', admin: ?AdminUser}
     */
    public function attemptCredentials(
        string $email,
        string $password,
        bool $remember,
        Request $request,
    ): array {
        $normalizedEmail = strtolower(trim($email));
        $admin = $this->adminUsers->findByEmail($normalizedEmail);

        if (! $admin instanceof AdminUser || ! Hash::check($password, $admin->password)) {
            $this->activityLogs->record(
                action: 'admin.login.failed',
                description: 'Failed admin login attempt with invalid credentials.',
                subjectType: AdminUser::class,
                subjectId: $admin instanceof AdminUser ? (string) $admin->getAuthIdentifier() : null,
                adminUserId: $admin instanceof AdminUser ? (string) $admin->getAuthIdentifier() : null,
                adminEmail: $normalizedEmail,
                ipAddress: $request->ip(),
            );

            return [
                'status' => 'invalid_credentials',
                'admin' => null,
            ];
        }

        if (! $admin->isAdmin()) {
            $this->activityLogs->record(
                action: 'admin.login.blocked_inactive',
                description: 'Blocked admin login attempt for an inactive or unauthorized account.',
                subjectType: AdminUser::class,
                subjectId: (string) $admin->getAuthIdentifier(),
                adminUserId: (string) $admin->getAuthIdentifier(),
                adminEmail: $admin->email,
                ipAddress: $request->ip(),
            );

            return [
                'status' => 'inactive',
                'admin' => null,
            ];
        }

        if ($admin->hasTwoFactorEnabled()) {
            $request->session()->regenerate();
            $request->session()->put(self::SESSION_PENDING_ID, (string) $admin->getAuthIdentifier());
            $request->session()->put(self::SESSION_PENDING_REMEMBER, $remember);
            $request->session()->put(
                self::SESSION_PENDING_EXPIRES_AT,
                CarbonImmutable::now()->addMinutes(self::PENDING_TTL_MINUTES)->getTimestamp(),
            );

            $this->activityLogs->record(
                action: 'admin.login.challenge_required',
                description: 'Password verified; awaiting TOTP two-factor verification.',
                subjectType: AdminUser::class,
                subjectId: (string) $admin->getAuthIdentifier(),
                adminUserId: (string) $admin->getAuthIdentifier(),
                adminEmail: $admin->email,
                ipAddress: $request->ip(),
            );

            return [
                'status' => 'two_factor_required',
                'admin' => $admin,
            ];
        }

        $this->completeLogin($admin, $remember, $request, 'password');

        return [
            'status' => 'authenticated',
            'admin' => $admin,
        ];
    }

    public function completeLogin(
        AdminUser $admin,
        bool $remember,
        Request $request,
        string $method = 'password',
    ): void {
        $this->clearPendingTwoFactorSession($request);

        Auth::guard('admin')->login($admin, $remember);
        $request->session()->regenerate();

        $this->adminUsers->update($admin, [
            'last_login_at' => CarbonImmutable::now(),
        ]);

        $this->activityLogs->record(
            action: 'admin.login.success',
            description: 'Administrator signed in successfully.',
            subjectType: AdminUser::class,
            subjectId: (string) $admin->getAuthIdentifier(),
            adminUserId: (string) $admin->getAuthIdentifier(),
            adminEmail: $admin->email,
            metadata: [
                'method' => $method,
                'remember' => $remember,
            ],
            ipAddress: $request->ip(),
        );
    }

    public function logout(Request $request): void
    {
        $admin = Auth::guard('admin')->user();

        if ($admin instanceof AdminUser) {
            $this->activityLogs->record(
                action: 'admin.logout',
                description: 'Administrator signed out.',
                subjectType: AdminUser::class,
                subjectId: (string) $admin->getAuthIdentifier(),
                adminUserId: (string) $admin->getAuthIdentifier(),
                adminEmail: $admin->email,
                ipAddress: $request->ip(),
            );
        }

        Auth::guard('admin')->logout();
        $this->clearPendingTwoFactorSession($request);

        if ($request->hasSession()) {
            $request->session()->invalidate();
            $request->session()->regenerateToken();
        }
    }

    public function getPendingTwoFactorAdmin(Request $request): ?AdminUser
    {
        $pendingId = $request->session()->get(self::SESSION_PENDING_ID);
        $expiresAt = $request->session()->get(self::SESSION_PENDING_EXPIRES_AT);

        if (! is_string($pendingId) || $pendingId === '' || ! is_int($expiresAt)) {
            return null;
        }

        if (CarbonImmutable::now()->getTimestamp() > $expiresAt) {
            $this->clearPendingTwoFactorSession($request);

            return null;
        }

        $admin = $this->adminUsers->findById($pendingId);

        if (! $admin instanceof AdminUser || ! $admin->isAdmin() || ! $admin->hasTwoFactorEnabled()) {
            $this->clearPendingTwoFactorSession($request);

            return null;
        }

        return $admin;
    }

    public function clearPendingTwoFactorSession(Request $request): void
    {
        if (! $request->hasSession()) {
            return;
        }

        $request->session()->forget([
            self::SESSION_PENDING_ID,
            self::SESSION_PENDING_REMEMBER,
            self::SESSION_PENDING_EXPIRES_AT,
        ]);
    }

    public function createAdmin(
        string $name,
        string $email,
        string $password,
        string $role = 'admin',
        bool $isActive = true,
        ?AdminUser $actor = null,
        ?string $ipAddress = null,
    ): AdminUser {
        $admin = $this->adminUsers->create([
            'name' => trim($name),
            'email' => strtolower(trim($email)),
            'password' => $password,
            'role' => $role,
            'is_active' => $isActive,
        ]);

        $this->activityLogs->record(
            action: 'admin.account.created',
            description: 'Created administrator account.',
            subjectType: AdminUser::class,
            subjectId: (string) $admin->getAuthIdentifier(),
            adminUserId: $actor instanceof AdminUser ? (string) $actor->getAuthIdentifier() : null,
            adminEmail: $actor instanceof AdminUser ? $actor->email : $admin->email,
            metadata: [
                'created_email' => $admin->email,
                'role' => $admin->role,
                'is_active' => $admin->is_active,
            ],
            ipAddress: $ipAddress,
        );

        return $admin;
    }

    public function setAccountActive(
        AdminUser $admin,
        bool $isActive,
        ?AdminUser $actor = null,
        ?string $ipAddress = null,
    ): AdminUser {
        $updated = $this->adminUsers->update($admin, [
            'is_active' => $isActive,
        ]);

        $this->activityLogs->record(
            action: 'admin.account.status_changed',
            description: $isActive
                ? 'Activated administrator account.'
                : 'Deactivated administrator account.',
            subjectType: AdminUser::class,
            subjectId: (string) $updated->getAuthIdentifier(),
            adminUserId: $actor instanceof AdminUser ? (string) $actor->getAuthIdentifier() : null,
            adminEmail: $actor instanceof AdminUser ? $actor->email : $updated->email,
            metadata: [
                'target_email' => $updated->email,
                'is_active' => $isActive,
            ],
            ipAddress: $ipAddress,
        );

        return $updated;
    }
}
