<?php

declare(strict_types=1);

namespace App\Models;

use App\Services\SiteSettingsService;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Cache;
use MongoDB\Laravel\Eloquent\Model;

/**
 * @property string $_id
 * @property string $id
 * @property string $key
 * @property string $brand_name
 * @property string $tagline
 * @property string $hero_headline
 * @property string $hero_subheadline
 * @property string $about_summary
 * @property string $brand_story
 * @property string $mission
 * @property string $vision
 * @property string $teaching_philosophy
 * @property string|null $contact_email
 * @property string|null $contact_phone
 * @property string|null $contact_location
 * @property string|null $whatsapp_number
 * @property string|null $business_hours
 * @property string|null $google_maps_embed_url
 * @property string|null $instagram_url
 * @property string|null $youtube_url
 * @property string $footer_text
 * @property string|null $seo_title
 * @property string|null $seo_description
 * @property string|null $seo_og_image_url
 * @property string|null $ga4_measurement_id
 * @property string|null $gsc_verification_code
 * @property string|null $admin_notification_email
 * @property bool $notify_admin_on_enquiry
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class SiteSetting extends Model
{
    public const DEFAULT_KEY = 'default';

    protected $connection = 'mongodb';

    /** @var string */
    protected $collection = 'site_settings';

    /**
     * @var list<string>
     */
    protected $fillable = [
        'key',
        'brand_name',
        'tagline',
        'hero_headline',
        'hero_subheadline',
        'about_summary',
        'brand_story',
        'mission',
        'vision',
        'teaching_philosophy',
        'contact_email',
        'contact_phone',
        'contact_location',
        'whatsapp_number',
        'business_hours',
        'google_maps_embed_url',
        'instagram_url',
        'youtube_url',
        'footer_text',
        'seo_title',
        'seo_description',
        'seo_og_image_url',
        'ga4_measurement_id',
        'gsc_verification_code',
        'admin_notification_email',
        'notify_admin_on_enquiry',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'notify_admin_on_enquiry' => 'boolean',
            'created_at' => 'datetime',
            'updated_at' => 'datetime',
        ];
    }

    protected static function booted(): void
    {
        $flush = static function (): void {
            Cache::forget(SiteSettingsService::CACHE_KEY);
        };

        static::saved($flush);
        static::deleted($flush);
    }
}
