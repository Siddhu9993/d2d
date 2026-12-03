<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Support\Carbon;
use MongoDB\Laravel\Eloquent\Model;

/**
 * @property string $_id
 * @property string $id
 * @property string $key
 * @property string $name
 * @property string $designation
 * @property string $biography
 * @property string|null $profile_image_url
 * @property list<string> $expertise
 * @property list<string> $achievements
 * @property array<string, string|null> $social_links
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class MentorProfile extends Model
{
    public const PRIMARY_KEY = 'primary';

    protected $connection = 'mongodb';

    /** @var string */
    protected $collection = 'mentor_profiles';

    /**
     * @var list<string>
     */
    protected $fillable = [
        'key',
        'name',
        'designation',
        'biography',
        'profile_image_url',
        'expertise',
        'achievements',
        'social_links',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'created_at' => 'datetime',
            'updated_at' => 'datetime',
        ];
    }

    protected static function booted(): void
    {
        $flush = static function (): void {
            \Illuminate\Support\Facades\Cache::forget(\App\Services\MentorService::CACHE_KEY);
        };

        static::saved($flush);
        static::deleted($flush);
    }
}
