<?php

namespace App\Http\Middleware;

use App\Models\AdminUser;
use App\Services\SiteSettingsService;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    public function __construct(
        private readonly SiteSettingsService $siteSettings,
    ) {}

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $site = $this->siteSettings->getSettings();
        $admin = $request->user('admin');

        $adminPayload = $admin instanceof AdminUser && $admin->isAdmin()
            ? [
                'id' => (string) $admin->getAuthIdentifier(),
                'name' => $admin->name,
                'email' => $admin->email,
                'role' => $admin->role,
                'two_factor_enabled' => $admin->hasTwoFactorEnabled(),
                'last_login_at' => $admin->last_login_at?->toIso8601String(),
            ]
            : null;

        return [
            ...parent::share($request),
            'name' => config('app.name', 'Dream2Dev'),
            'brand' => [
                'name' => $site['brand_name'],
                'tagline' => $site['tagline'],
                'contact_email' => $site['contact_email'],
                'contact_phone' => $site['contact_phone'] ?? null,
                'contact_location' => $site['contact_location'],
                'whatsapp_number' => $site['whatsapp_number'] ?? null,
                'business_hours' => $site['business_hours'] ?? null,
                'google_maps_embed_url' => $site['google_maps_embed_url'] ?? null,
                'instagram_url' => $site['instagram_url'],
                'youtube_url' => $site['youtube_url'],
                'footer_text' => $site['footer_text'],
                'seo_title' => $site['seo_title'] ?? 'Dream2Dev — Learn. Build. Grow.',
                'seo_description' => $site['seo_description'] ?? '',
                'seo_og_image_url' => $site['seo_og_image_url'] ?? '/images/dream2dev-logo.jpg',
                'ga4_measurement_id' => $site['ga4_measurement_id'] ?? null,
                'gsc_verification_code' => $site['gsc_verification_code'] ?? null,
            ],
            'flash' => [
                'status' => $request->session()->get('status'),
                'error' => $request->session()->get('error'),
                'enquiry_success' => $request->session()->get('enquiry_success'),
            ],
            'auth' => [
                'user' => null,
                'admin' => $adminPayload,
            ],
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
        ];
    }
}
