<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\MentorProfile;
use App\Repositories\Contracts\MentorProfileRepositoryInterface;
use App\Support\SafeUrl;
use Illuminate\Support\Facades\Cache;

class MentorService
{
    public const CACHE_KEY = 'public:mentor_profile';

    public function __construct(
        private readonly MentorProfileRepositoryInterface $mentors,
        private readonly PublicCatalogService $defaults,
    ) {}

    /**
     * @return array<string, mixed>
     */
    public function getProfile(): array
    {
        /** @var array<string, mixed> */
        return Cache::remember(self::CACHE_KEY, now()->addMinutes(30), function (): array {
            $profile = $this->mentors->getPrimary();

            if ($profile === null) {
                return $this->defaults->mentorProfile();
            }

            return $this->serialize($profile);
        });
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function updateProfile(array $data): MentorProfile
    {
        if (array_key_exists('profile_image_url', $data)) {
            $data['profile_image_url'] = SafeUrl::sanitizeHttpUrl(
                is_string($data['profile_image_url']) ? $data['profile_image_url'] : null,
            );
        }

        if (isset($data['social_links']) && is_array($data['social_links'])) {
            $sanitized = [];
            foreach (['youtube', 'instagram', 'linkedin', 'github', 'website'] as $platform) {
                $val = $data['social_links'][$platform] ?? null;
                $sanitized[$platform] = is_string($val) ? SafeUrl::sanitizeHttpUrl($val) : null;
            }
            $data['social_links'] = $sanitized;
        }

        $saved = $this->mentors->upsertPrimary($data);
        Cache::forget(self::CACHE_KEY);

        return $saved;
    }

    /**
     * @return array<string, mixed>
     */
    public function serialize(MentorProfile $profile): array
    {
        $social = $profile->social_links;

        return [
            'id' => (string) $profile->id,
            'name' => $profile->name,
            'designation' => $profile->designation,
            'biography' => $profile->biography,
            'profile_image_url' => SafeUrl::sanitizeHttpUrl($profile->profile_image_url),
            'expertise' => $profile->expertise,
            'achievements' => $profile->achievements,
            'social_links' => [
                'youtube' => SafeUrl::sanitizeHttpUrl($social['youtube'] ?? null),
                'instagram' => SafeUrl::sanitizeHttpUrl($social['instagram'] ?? null),
                'linkedin' => SafeUrl::sanitizeHttpUrl($social['linkedin'] ?? null),
                'github' => SafeUrl::sanitizeHttpUrl($social['github'] ?? null),
                'website' => SafeUrl::sanitizeHttpUrl($social['website'] ?? null),
            ],
            'updated_at' => $profile->updated_at?->toIso8601String(),
        ];
    }
}
