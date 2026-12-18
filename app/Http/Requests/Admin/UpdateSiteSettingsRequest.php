<?php

declare(strict_types=1);

namespace App\Http\Requests\Admin;

use App\Models\AdminUser;
use App\Support\SafeUrl;
use Illuminate\Foundation\Http\FormRequest;

class UpdateSiteSettingsRequest extends FormRequest
{
    public function authorize(): bool
    {
        $admin = $this->user('admin');

        return $admin instanceof AdminUser && $admin->isAdmin();
    }

    /**
     * @return array<string, list<mixed>>
     */
    public function rules(): array
    {
        return [
            'brand_name' => ['required', 'string', 'min:2', 'max:80'],
            'tagline' => ['required', 'string', 'min:2', 'max:120'],
            'hero_headline' => ['required', 'string', 'min:5', 'max:200'],
            'hero_subheadline' => ['required', 'string', 'min:10', 'max:500'],
            'about_summary' => ['required', 'string', 'min:10', 'max:1000'],
            'brand_story' => ['required', 'string', 'min:20', 'max:3000'],
            'mission' => ['required', 'string', 'min:10', 'max:1500'],
            'vision' => ['required', 'string', 'min:10', 'max:1500'],
            'teaching_philosophy' => ['required', 'string', 'min:10', 'max:1500'],
            'contact_email' => ['nullable', 'email:rfc', 'max:180'],
            'contact_phone' => ['nullable', 'string', 'max:30'],
            'contact_location' => ['nullable', 'string', 'max:160'],
            'whatsapp_number' => ['nullable', 'string', 'max:25'],
            'business_hours' => ['nullable', 'string', 'max:120'],
            'google_maps_embed_url' => ['nullable', 'url:http,https', 'max:1000'],
            'instagram_url' => ['nullable', 'url:http,https', 'max:500'],
            'youtube_url' => ['nullable', 'url:http,https', 'max:500'],
            'footer_text' => ['required', 'string', 'min:5', 'max:400'],
            'seo_title' => ['nullable', 'string', 'max:160'],
            'seo_description' => ['nullable', 'string', 'max:320'],
            'seo_og_image_url' => ['nullable', 'string', 'max:500'],
            'seo_og_image_file' => SafeUrl::imageUploadRules(false),
            'ga4_measurement_id' => ['nullable', 'string', 'max:40'],
            'gsc_verification_code' => ['nullable', 'string', 'max:120'],
            'admin_notification_email' => ['nullable', 'email:rfc', 'max:180'],
            'notify_admin_on_enquiry' => ['boolean'],
        ];
    }
}
