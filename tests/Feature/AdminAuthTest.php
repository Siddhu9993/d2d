<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\ActivityLog;
use App\Models\AdminUser;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\RateLimiter;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\Concerns\ResetsMongoCollections;
use Tests\TestCase;

class AdminAuthTest extends TestCase
{
    use ResetsMongoCollections;

    protected function setUp(): void
    {
        parent::setUp();
        $this->resetMongoCollections();
        RateLimiter::clear('admin@dream2dev.in|127.0.0.1');
        RateLimiter::clear('ip:127.0.0.1');
    }

    private function createAdmin(array $overrides = []): AdminUser
    {
        return AdminUser::query()->create(array_merge([
            'name' => 'Siddhesh Thorat',
            'email' => 'admin@dream2dev.in',
            'password' => 'Dream2Dev#Admin99!',
            'role' => 'admin',
            'is_active' => true,
        ], $overrides));
    }

    public function test_public_registration_and_starter_auth_routes_are_disabled(): void
    {
        $this->get('/register')->assertNotFound();
        $this->post('/register', [
            'name' => 'Attacker',
            'email' => 'attacker@example.com',
            'password' => 'Dream2Dev#Admin99!',
            'password_confirmation' => 'Dream2Dev#Admin99!',
        ])->assertNotFound();

        $this->get('/login')->assertNotFound();
        $this->post('/login', [
            'email' => 'admin@dream2dev.in',
            'password' => 'Dream2Dev#Admin99!',
        ])->assertNotFound();
        $this->post('/logout')->assertNotFound();
        $this->get('/dashboard')->assertNotFound();
        $this->get('/settings/profile')->assertNotFound();
        $this->get('/settings/security')->assertNotFound();
    }

    public function test_unauthenticated_requests_to_admin_routes_are_blocked(): void
    {
        $this->get('/admin')->assertRedirect('/admin/login');
        $this->get('/admin/security')->assertRedirect('/admin/login');

        $this->getJson('/admin')->assertUnauthorized();
        $this->getJson('/admin/security')->assertUnauthorized();
    }

    public function test_admin_login_screen_renders_without_public_registration_links(): void
    {
        $this->get('/admin/login')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/auth/login')
                ->where('auth.admin', null));
    }

    public function test_admin_can_login_with_valid_credentials_and_regenerates_session(): void
    {
        $admin = $this->createAdmin();

        $this->startSession();
        $previousSessionId = session()->getId();

        $response = $this->post('/admin/login', [
            'email' => 'admin@dream2dev.in',
            'password' => 'Dream2Dev#Admin99!',
            'remember' => true,
        ]);

        $response->assertRedirect('/admin');
        $this->assertAuthenticatedAs($admin, 'admin');
        $this->assertNotSame($previousSessionId, session()->getId());

        $freshAdmin = $admin->fresh();
        $this->assertNotNull($freshAdmin?->last_login_at);

        $this->get('/admin')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/dashboard')
                ->where('auth.admin.email', 'admin@dream2dev.in'));

        $this->assertNotNull(ActivityLog::query()->where('action', 'admin.login.success')->first());
    }

    public function test_invalid_credentials_are_rejected_and_logged(): void
    {
        $this->createAdmin();

        $response = $this->from('/admin/login')->post('/admin/login', [
            'email' => 'admin@dream2dev.in',
            'password' => 'WrongPassword123!',
        ]);

        $response->assertRedirect('/admin/login');
        $response->assertSessionHasErrors('email');
        $this->assertGuest('admin');

        $log = ActivityLog::query()->where('action', 'admin.login.failed')->first();
        $this->assertNotNull($log);
        $this->assertSame('admin@dream2dev.in', $log->admin_email);
    }

    public function test_inactive_admin_login_is_rejected(): void
    {
        $this->createAdmin([
            'email' => 'inactive@dream2dev.in',
            'is_active' => false,
        ]);

        $response = $this->from('/admin/login')->post('/admin/login', [
            'email' => 'inactive@dream2dev.in',
            'password' => 'Dream2Dev#Admin99!',
        ]);

        $response->assertRedirect('/admin/login');
        $response->assertSessionHasErrors('email');
        $this->assertGuest('admin');
        $this->assertNotNull(ActivityLog::query()->where('action', 'admin.login.blocked_inactive')->first());
    }

    public function test_deactivated_admin_session_is_terminated_and_forbidden(): void
    {
        $admin = $this->createAdmin();

        $this->actingAs($admin, 'admin');
        $this->get('/admin')->assertOk();

        $admin->is_active = false;
        $admin->save();

        $this->get('/admin')->assertForbidden();
        $this->assertGuest('admin');
        $this->assertNotNull(ActivityLog::query()->where('action', 'admin.access.denied_inactive')->first());
    }

    public function test_admin_logout_invalidates_session_and_prevents_further_admin_access(): void
    {
        $admin = $this->createAdmin();

        $this->post('/admin/login', [
            'email' => 'admin@dream2dev.in',
            'password' => 'Dream2Dev#Admin99!',
        ])->assertRedirect('/admin');

        $authenticatedSessionId = session()->getId();

        $logoutResponse = $this->post('/admin/logout');
        $logoutResponse->assertRedirect('/admin/login');

        $this->assertGuest('admin');
        $this->assertFalse(Auth::guard('admin')->check());
        $this->assertNotSame($authenticatedSessionId, session()->getId());

        $this->get('/admin')->assertRedirect('/admin/login');
        $this->assertNotNull(ActivityLog::query()->where('action', 'admin.logout')->first());
    }

    public function test_rate_limiting_blocks_excessive_failed_login_attempts(): void
    {
        $this->createAdmin();

        for ($attempt = 1; $attempt <= 5; $attempt++) {
            $this->post('/admin/login', [
                'email' => 'admin@dream2dev.in',
                'password' => 'WrongPassword123!',
            ])->assertSessionHasErrors('email');
        }

        $this->post('/admin/login', [
            'email' => 'admin@dream2dev.in',
            'password' => 'WrongPassword123!',
        ])->assertStatus(429);
    }
}
