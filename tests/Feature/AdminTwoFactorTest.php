<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\ActivityLog;
use App\Models\AdminUser;
use App\Services\AdminTwoFactorService;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\RateLimiter;
use Inertia\Testing\AssertableInertia as Assert;
use PragmaRX\Google2FA\Google2FA;
use Tests\Concerns\ResetsMongoCollections;
use Tests\TestCase;

class AdminTwoFactorTest extends TestCase
{
    use ResetsMongoCollections;

    protected function setUp(): void
    {
        parent::setUp();
        $this->resetMongoCollections();
        RateLimiter::clear('ip:127.0.0.1');
    }

    private function createAdmin(): AdminUser
    {
        return AdminUser::query()->create([
            'name' => 'Siddhesh Thorat',
            'email' => 'admin@dream2dev.in',
            'password' => 'Dream2Dev#Admin99!',
            'role' => 'admin',
            'is_active' => true,
        ]);
    }

    /**
     * @return array{secret: string, recoveryCodes: list<string>}
     */
    private function enrollAndConfirmTwoFactor(AdminUser $admin): array
    {
        $service = app(AdminTwoFactorService::class);
        $setup = $service->beginEnrollment($admin);
        $otp = (new Google2FA)->getCurrentOtp($setup['secret']);
        $recoveryCodes = $service->confirmEnrollment($admin, $otp, '127.0.0.1');

        $this->assertIsArray($recoveryCodes);

        return [
            'secret' => $setup['secret'],
            'recoveryCodes' => $recoveryCodes,
        ];
    }

    public function test_admin_can_enroll_and_confirm_totp_two_factor_authentication(): void
    {
        $admin = $this->createAdmin();

        $this->actingAs($admin, 'admin')
            ->post('/admin/security/two-factor')
            ->assertRedirect('/admin/security');

        $pendingAdmin = $admin->fresh();
        $this->assertNotNull($pendingAdmin);
        $this->assertFalse($pendingAdmin->hasTwoFactorEnabled());
        $this->assertNotNull($pendingAdmin->two_factor_secret);

        $secret = Crypt::decryptString((string) $pendingAdmin->two_factor_secret);
        $this->get('/admin/security')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/security')
                ->where('twoFactorEnabled', false)
                ->where('pendingSetup.secret', $secret)
                ->where('pendingSetup.qr_code_svg', fn (string $svg) => str_contains($svg, '<svg')));

        $this->from('/admin/security')
            ->post('/admin/security/two-factor/confirm', ['code' => '000000'])
            ->assertSessionHasErrors('code');

        $this->assertFalse((bool) $admin->fresh()?->hasTwoFactorEnabled());

        $validOtp = (new Google2FA)->getCurrentOtp($secret);
        $confirmResponse = $this->post('/admin/security/two-factor/confirm', [
            'code' => $validOtp,
        ]);

        $confirmResponse->assertRedirect('/admin/security');
        $confirmResponse->assertSessionHas('recovery_codes');

        $confirmedAdmin = $admin->fresh();
        $this->assertNotNull($confirmedAdmin);
        $this->assertTrue($confirmedAdmin->hasTwoFactorEnabled());
        $this->assertNotNull(ActivityLog::query()->where('action', 'admin.2fa.enabled')->first());
    }

    public function test_two_factor_login_challenge_requires_valid_otp_before_authenticating(): void
    {
        $admin = $this->createAdmin();
        $enrollment = $this->enrollAndConfirmTwoFactor($admin);

        $loginResponse = $this->post('/admin/login', [
            'email' => 'admin@dream2dev.in',
            'password' => 'Dream2Dev#Admin99!',
        ]);

        $loginResponse->assertRedirect('/admin/two-factor-challenge');
        $this->assertGuest('admin');

        $this->get('/admin/two-factor-challenge')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/auth/two-factor-challenge')
                ->where('email', 'admin@dream2dev.in'));

        $this->from('/admin/two-factor-challenge')
            ->post('/admin/two-factor-challenge', ['code' => '000000'])
            ->assertSessionHasErrors('code');
        $this->assertGuest('admin');

        $validOtp = (new Google2FA)->getCurrentOtp($enrollment['secret']);
        $challengeResponse = $this->post('/admin/two-factor-challenge', [
            'code' => $validOtp,
        ]);

        $challengeResponse->assertRedirect('/admin');
        $this->assertAuthenticatedAs($admin->fresh(), 'admin');
    }

    public function test_recovery_code_allows_single_use_login_and_regeneration(): void
    {
        $admin = $this->createAdmin();
        $enrollment = $this->enrollAndConfirmTwoFactor($admin);
        $firstRecoveryCode = $enrollment['recoveryCodes'][0];

        $this->post('/admin/login', [
            'email' => 'admin@dream2dev.in',
            'password' => 'Dream2Dev#Admin99!',
        ])->assertRedirect('/admin/two-factor-challenge');

        $this->post('/admin/two-factor-challenge', [
            'recovery_code' => $firstRecoveryCode,
        ])->assertRedirect('/admin');

        $this->assertAuthenticatedAs($admin->fresh(), 'admin');

        $this->post('/admin/logout')->assertRedirect('/admin/login');

        $this->post('/admin/login', [
            'email' => 'admin@dream2dev.in',
            'password' => 'Dream2Dev#Admin99!',
        ])->assertRedirect('/admin/two-factor-challenge');

        $this->post('/admin/two-factor-challenge', [
            'recovery_code' => $firstRecoveryCode,
        ])->assertSessionHasErrors('recovery_code');
        $this->assertGuest('admin');

        $this->actingAs($admin->fresh(), 'admin');
        $regenResponse = $this->post('/admin/security/two-factor/recovery-codes');
        $regenResponse->assertRedirect('/admin/security');
        $regenResponse->assertSessionHas('recovery_codes');

        $newCodes = session('recovery_codes');
        $this->assertIsArray($newCodes);
        $this->assertCount(8, $newCodes);
        $this->assertNotContains($enrollment['recoveryCodes'][1], $newCodes);
        $this->assertNotNull(ActivityLog::query()->where('action', 'admin.2fa.recovery_codes_regenerated')->first());
    }

    public function test_rate_limiting_blocks_excessive_two_factor_challenge_attempts(): void
    {
        $admin = $this->createAdmin();
        $this->enrollAndConfirmTwoFactor($admin);

        RateLimiter::clear(((string) $admin->getAuthIdentifier()).'|127.0.0.1');

        $this->post('/admin/login', [
            'email' => 'admin@dream2dev.in',
            'password' => 'Dream2Dev#Admin99!',
        ])->assertRedirect('/admin/two-factor-challenge');

        for ($attempt = 1; $attempt <= 5; $attempt++) {
            $this->post('/admin/two-factor-challenge', [
                'code' => '000000',
            ])->assertSessionHasErrors('code');
        }

        $this->post('/admin/two-factor-challenge', [
            'code' => '000000',
        ])->assertStatus(429);
    }

    public function test_disabling_two_factor_requires_both_valid_password_and_valid_otp(): void
    {
        $admin = $this->createAdmin();
        $enrollment = $this->enrollAndConfirmTwoFactor($admin);
        $freshAdmin = $admin->fresh();
        $this->assertNotNull($freshAdmin);

        $this->actingAs($freshAdmin, 'admin');

        $validOtp = (new Google2FA)->getCurrentOtp($enrollment['secret']);

        $this->from('/admin/security')->delete('/admin/security/two-factor', [
            'current_password' => 'WrongPassword123!',
            'code' => $validOtp,
        ])->assertSessionHasErrors('current_password');
        $this->assertTrue((bool) $admin->fresh()?->hasTwoFactorEnabled());

        $this->from('/admin/security')->delete('/admin/security/two-factor', [
            'current_password' => 'Dream2Dev#Admin99!',
            'code' => '000000',
        ])->assertSessionHasErrors('code');
        $this->assertTrue((bool) $admin->fresh()?->hasTwoFactorEnabled());

        $this->from('/admin/security')->delete('/admin/security/two-factor', [
            'current_password' => 'Dream2Dev#Admin99!',
            'code' => $validOtp,
        ])->assertRedirect('/admin/security');

        $disabledAdmin = $admin->fresh();
        $this->assertNotNull($disabledAdmin);
        $this->assertFalse($disabledAdmin->hasTwoFactorEnabled());
        $this->assertNull($disabledAdmin->two_factor_secret);
        $this->assertNull($disabledAdmin->two_factor_recovery_codes);
        $this->assertNotNull(ActivityLog::query()->where('action', 'admin.2fa.disabled')->first());
    }
}
