<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\SiteSetting;
use App\Repositories\Contracts\SiteSettingRepositoryInterface;
use App\Support\SafeUrl;
use Illuminate\Support\Facades\Cache;

class SiteSettingsService
{
    public const CACHE_KEY = 'public:site_settings';

    public function __construct(
        private readonly SiteSettingRepositoryInterface $settings,
        private readonly PublicCatalogService $defaults,
    ) {}

    /**
     * @return array<string, mixed>
     */
    public function getSettings(): array
    {
        /** @var array<string, mixed> */
        return Cache::remember(self::CACHE_KEY, now()->addMinutes(30), function (): array {
            $record = $this->settings->getDefault();

            if ($record === null) {
                return $this->defaults->siteSettings();
            }

            return $this->serialize($record);
        });
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function updateSettings(array $data): SiteSetting
    {
        foreach (['instagram_url', 'youtube_url', 'seo_og_image_url', 'google_maps_embed_url'] as $urlField) {
            if (array_key_exists($urlField, $data)) {
                $data[$urlField] = SafeUrl::sanitizeHttpUrl(
                    is_string($data[$urlField]) ? $data[$urlField] : null,
                );
            }
        }

        $saved = $this->settings->upsertDefault($data);
        Cache::forget(self::CACHE_KEY);

        return $saved;
    }

    /**
     * @return array<string, mixed>
     */
    public function serialize(SiteSetting $setting): array
    {
        return [
            'id' => (string) $setting->id,
            'brand_name' => $setting->brand_name,
            'tagline' => $setting->tagline,
            'hero_headline' => $setting->hero_headline,
            'hero_subheadline' => $setting->hero_subheadline,
            'about_summary' => $setting->about_summary,
            'brand_story' => $setting->brand_story,
            'mission' => $setting->mission,
            'vision' => $setting->vision,
            'teaching_philosophy' => $setting->teaching_philosophy,
            'contact_email' => $setting->contact_email,
            'contact_phone' => $setting->contact_phone,
            'contact_location' => $setting->contact_location,
            'whatsapp_number' => $setting->whatsapp_number,
            'business_hours' => $setting->business_hours,
            'google_maps_embed_url' => SafeUrl::sanitizeHttpUrl($setting->google_maps_embed_url),
            'instagram_url' => SafeUrl::sanitizeHttpUrl($setting->instagram_url),
            'youtube_url' => SafeUrl::sanitizeHttpUrl($setting->youtube_url),
            'footer_text' => $setting->footer_text,
            'seo_title' => $setting->seo_title ?: 'Dream2Dev — Learn. Build. Grow.',
            'seo_description' => $setting->seo_description ?: 'Learn programming, master core technology, build real-world projects, and grow from learner to developer with Dream2Dev.',
            'seo_og_image_url' => SafeUrl::sanitizeHttpUrl($setting->seo_og_image_url) ?: '/images/dream2dev-logo.jpg',
            'ga4_measurement_id' => $setting->ga4_measurement_id,
            'gsc_verification_code' => $setting->gsc_verification_code,
            'admin_notification_email' => $setting->admin_notification_email,
            'notify_admin_on_enquiry' => (bool) ($setting->notify_admin_on_enquiry ?? true),
            'updated_at' => $setting->updated_at?->toIso8601String(),
        ];
    }
}
