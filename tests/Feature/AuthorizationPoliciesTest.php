<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\ActivityLog;
use App\Models\AdminUser;
use App\Models\Course;
use App\Models\Enquiry;
use App\Models\EnquiryNote;
use App\Models\MentorProfile;
use App\Models\SiteSetting;
use App\Models\User;
use App\Models\YoutubeVideo;
use Illuminate\Support\Facades\Gate;
use Tests\TestCase;

class AuthorizationPoliciesTest extends TestCase
{
    public function test_active_admin_user_is_authorized_and_non_admins_are_denied(): void
    {
        $activeAdmin = new AdminUser([
            'name' => 'Siddhesh Thorat',
            'email' => 'admin@dream2dev.test',
            'role' => 'super_admin',
            'is_active' => true,
        ]);

        $inactiveAdmin = new AdminUser([
            'name' => 'Disabled Admin',
            'email' => 'disabled@dream2dev.test',
            'role' => 'admin',
            'is_active' => false,
        ]);

        $regularUser = new User([
            'name' => 'Public User',
            'email' => 'public@example.com',
        ]);

        $models = [
            Course::class,
            Enquiry::class,
            EnquiryNote::class,
            YoutubeVideo::class,
            MentorProfile::class,
            SiteSetting::class,
        ];

        foreach ($models as $modelClass) {
            $this->assertTrue(Gate::forUser($activeAdmin)->allows('viewAny', $modelClass));
            $this->assertTrue(Gate::forUser($activeAdmin)->allows('create', $modelClass));
            $this->assertTrue(Gate::forUser($activeAdmin)->allows('update', $modelClass));
            $this->assertTrue(Gate::forUser($activeAdmin)->allows('delete', $modelClass));

            $this->assertFalse(Gate::forUser($inactiveAdmin)->allows('viewAny', $modelClass));
            $this->assertFalse(Gate::forUser($regularUser)->allows('viewAny', $modelClass));
            $this->assertFalse(Gate::forUser(null)->allows('viewAny', $modelClass));
        }

        $this->assertTrue(Gate::forUser($activeAdmin)->allows('viewAny', ActivityLog::class));
        $this->assertFalse(Gate::forUser($activeAdmin)->allows('delete', ActivityLog::class));
        $this->assertFalse(Gate::forUser($inactiveAdmin)->allows('viewAny', ActivityLog::class));
    }
}
