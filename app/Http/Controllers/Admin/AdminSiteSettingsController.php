<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateSiteSettingsRequest;
use App\Models\AdminUser;
use App\Models\SiteSetting;
use App\Services\ActivityLogService;
use App\Services\SiteSettingsService;
use App\Support\ImageUpload;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminSiteSettingsController extends Controller
{
    public function __construct(
        private readonly SiteSettingsService $settings,
        private readonly ActivityLogService $activityLogs,
    ) {}

    public function edit(Request $request): Response
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        Gate::forUser($admin)->authorize('viewAny', SiteSetting::class);

        return Inertia::render('admin/settings/edit', [
            'settings' => $this->settings->getSettings(),
        ]);
    }

    public function update(UpdateSiteSettingsRequest $request): RedirectResponse
    {
        $admin = $request->user('admin');
        assert($admin instanceof AdminUser);

        Gate::forUser($admin)->authorize('update', new SiteSetting);

        $validated = $request->validated();
        $current = $this->settings->getSettings();

        $seoImageUrl = $validated['seo_og_image_url'] ?? $current['seo_og_image_url'] ?? null;
        $uploadedFile = $request->file('seo_og_image_file');
        if ($uploadedFile instanceof UploadedFile) {
            $previousImage = is_string($current['seo_og_image_url'] ?? null)
                ? $current['seo_og_image_url']
                : null;
            $seoImageUrl = ImageUpload::storePublicImage($uploadedFile, 'seo');
            ImageUpload::deleteLocalUploadIfOwned($previousImage);
        }

        $updated = $this->settings->updateSettings([
            'brand_name' => trim((string) $validated['brand_name']),
            'tagline' => trim((string) $validated['tagline']),
            'hero_headline' => trim((string) $validated['hero_headline']),
            'hero_subheadline' => trim((string) $validated['hero_subheadline']),
            'about_summary' => trim((string) $validated['about_summary']),
            'brand_story' => trim((string) $validated['brand_story']),
            'mission' => trim((string) $validated['mission']),
            'vision' => trim((string) $validated['vision']),
            'teaching_philosophy' => trim((string) $validated['teaching_philosophy']),
            'contact_email' => isset($validated['contact_email']) && is_string($validated['contact_email']) && trim($validated['contact_email']) !== ''
                ? strtolower(trim($validated['contact_email']))
                : null,
            'contact_phone' => isset($validated['contact_phone']) && is_string($validated['contact_phone']) && trim($validated['contact_phone']) !== ''
                ? trim($validated['contact_phone'])
                : null,
            'contact_location' => isset($validated['contact_location']) && is_string($validated['contact_location']) && trim($validated['contact_location']) !== ''
                ? trim($validated['contact_location'])
                : null,
            'whatsapp_number' => isset($validated['whatsapp_number']) && is_string($validated['whatsapp_number']) && trim($validated['whatsapp_number']) !== ''
                ? trim($validated['whatsapp_number'])
                : null,
            'business_hours' => isset($validated['business_hours']) && is_string($validated['business_hours']) && trim($validated['business_hours']) !== ''
                ? trim($validated['business_hours'])
                : null,
            'google_maps_embed_url' => $validated['google_maps_embed_url'] ?? null,
            'instagram_url' => $validated['instagram_url'] ?? null,
            'youtube_url' => $validated['youtube_url'] ?? null,
            'footer_text' => trim((string) $validated['footer_text']),
            'seo_title' => isset($validated['seo_title']) && is_string($validated['seo_title']) && trim($validated['seo_title']) !== ''
                ? trim($validated['seo_title'])
                : null,
            'seo_description' => isset($validated['seo_description']) && is_string($validated['seo_description']) && trim($validated['seo_description']) !== ''
                ? trim($validated['seo_description'])
                : null,
            'seo_og_image_url' => $seoImageUrl,
            'ga4_measurement_id' => isset($validated['ga4_measurement_id']) && is_string($validated['ga4_measurement_id']) && trim($validated['ga4_measurement_id']) !== ''
                ? trim($validated['ga4_measurement_id'])
                : null,
            'gsc_verification_code' => isset($validated['gsc_verification_code']) && is_string($validated['gsc_verification_code']) && trim($validated['gsc_verification_code']) !== ''
                ? trim($validated['gsc_verification_code'])
                : null,
            'admin_notification_email' => isset($validated['admin_notification_email']) && is_string($validated['admin_notification_email']) && trim($validated['admin_notification_email']) !== ''
                ? strtolower(trim($validated['admin_notification_email']))
                : null,
            'notify_admin_on_enquiry' => (bool) ($validated['notify_admin_on_enquiry'] ?? true),
        ]);

        $this->activityLogs->record(
            action: 'site_settings.updated',
            description: 'Updated website content, contact details, and SEO settings.',
            subjectType: 'site_setting',
            subjectId: (string) $updated->id,
            adminUserId: (string) $admin->getAuthIdentifier(),
            adminEmail: $admin->email,
            ipAddress: $request->ip(),
        );

        return redirect()
            ->route('admin.settings.edit')
            ->with('status', 'Site settings updated and synced across public pages.');
    }
}
