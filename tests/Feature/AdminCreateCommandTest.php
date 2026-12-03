<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\ActivityLog;
use App\Models\AdminUser;
use Illuminate\Support\Facades\Hash;
use Tests\Concerns\ResetsMongoCollections;
use Tests\TestCase;

class AdminCreateCommandTest extends TestCase
{
    use ResetsMongoCollections;

    protected function setUp(): void
    {
        parent::setUp();
        $this->resetMongoCollections();
    }

    public function test_creates_active_admin_via_artisan_command_with_hashed_password_and_audit_log(): void
    {
        $plainPassword = 'Dream2Dev#Admin99!';

        $this->artisan('admin:create')
            ->expectsQuestion('Administrator name', 'Siddhesh Thorat')
            ->expectsQuestion('Administrator email', 'Admin@Dream2Dev.in')
            ->expectsQuestion('Password (min 12 chars, mixed case, number, symbol)', $plainPassword)
            ->expectsQuestion('Confirm password', $plainPassword)
            ->expectsConfirmation('Should this administrator account be active immediately?', 'yes')
            ->doesntExpectOutputToContain($plainPassword)
            ->assertSuccessful();

        $admin = AdminUser::query()->where('email', 'admin@dream2dev.in')->first();

        $this->assertInstanceOf(AdminUser::class, $admin);
        $this->assertSame('Siddhesh Thorat', $admin->name);
        $this->assertSame('admin', $admin->role);
        $this->assertTrue($admin->is_active);
        $this->assertNotSame($plainPassword, $admin->password);
        $this->assertTrue(Hash::check($plainPassword, $admin->password));

        $log = ActivityLog::query()->where('action', 'admin.account.created')->first();
        $this->assertNotNull($log);
        $this->assertSame('admin@dream2dev.in', $log->admin_email);
        $this->assertStringNotContainsString($plainPassword, json_encode($log->metadata) ?: '');
    }

    public function test_prevents_duplicate_email_or_weak_password_in_admin_create_command(): void
    {
        AdminUser::query()->create([
            'name' => 'Existing Admin',
            'email' => 'existing@dream2dev.in',
            'password' => 'Dream2Dev#Strong99!',
            'role' => 'admin',
            'is_active' => true,
        ]);

        $this->artisan('admin:create')
            ->expectsQuestion('Administrator name', 'Duplicate Admin')
            ->expectsQuestion('Administrator email', 'existing@dream2dev.in')
            ->expectsOutputToContain('already exists')
            ->assertFailed();

        $this->artisan('admin:create')
            ->expectsQuestion('Administrator name', 'Weak Pass Admin')
            ->expectsQuestion('Administrator email', 'weak@dream2dev.in')
            ->expectsQuestion('Password (min 12 chars, mixed case, number, symbol)', 'weak123')
            ->expectsQuestion('Confirm password', 'weak123')
            ->assertFailed();

        $this->assertNull(AdminUser::query()->where('email', 'weak@dream2dev.in')->first());
    }

    public function test_creates_inactive_admin_when_declined(): void
    {
        $plainPassword = 'Dream2Dev#Inactive99!';

        $this->artisan('admin:create')
            ->expectsQuestion('Administrator name', 'Inactive Admin')
            ->expectsQuestion('Administrator email', 'inactive@dream2dev.in')
            ->expectsQuestion('Password (min 12 chars, mixed case, number, symbol)', $plainPassword)
            ->expectsQuestion('Confirm password', $plainPassword)
            ->expectsConfirmation('Should this administrator account be active immediately?', 'no')
            ->assertSuccessful();

        $admin = AdminUser::query()->where('email', 'inactive@dream2dev.in')->first();
        $this->assertInstanceOf(AdminUser::class, $admin);
        $this->assertFalse($admin->is_active);
    }
}
