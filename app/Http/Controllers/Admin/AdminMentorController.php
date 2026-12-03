<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateMentorProfileRequest;
use App\Models\AdminUser;
use App\Models\MentorProfile;
use App\Services\ActivityLogService;
use App\Services\MentorService;
use App\Support\ImageUpload;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminMentorController extends Controller
{
    public function __construct(
        private readonly MentorService $mentor,
        private readonly ActivityLogService $activityLogs,
    ) {}

    public function edit(Request $request): Response
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        Gate::forUser($admin)->authorize('viewAny', MentorProfile::class);

        return Inertia::render('admin/mentor/edit', [
            'mentor' => $this->mentor->getProfile(),
        ]);
    }

    public function update(UpdateMentorProfileRequest $request): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        Gate::forUser($admin)->authorize('update', new MentorProfile);

        $validated = $request->validated();
        $current = $this->mentor->getProfile();
        $profileImageUrl = $validated['profile_image_url'] ?? $current['profile_image_url'] ?? null;

        $uploadedFile = $request->file('profile_image_file');
        if ($uploadedFile instanceof UploadedFile) {
            $previousImage = is_string($current['profile_image_url'] ?? null)
                ? $current['profile_image_url']
                : null;
            $profileImageUrl = ImageUpload::storePublicImage($uploadedFile, 'mentor');
            ImageUpload::deleteLocalUploadIfOwned($previousImage);
        }

        $updated = $this->mentor->updateProfile([
            'name' => trim((string) $validated['name']),
            'designation' => trim((string) $validated['designation']),
            'biography' => trim((string) $validated['biography']),
            'profile_image_url' => $profileImageUrl,
            'expertise' => $validated['expertise'],
            'achievements' => $validated['achievements'] ?? [],
            'social_links' => $validated['social_links'] ?? [],
        ]);

        $this->activityLogs->record(
            action: 'mentor.updated',
            description: 'Updated mentor profile information.',
            subjectType: 'mentor_profile',
            subjectId: (string) $updated->id,
            adminUserId: (string) $admin->getAuthIdentifier(),
            adminEmail: $admin->email,
            ipAddress: $request->ip(),
        );

        return redirect()
            ->route('admin.mentor.edit')
            ->with('status', 'Mentor profile saved and synced to the public website.');
    }
}
