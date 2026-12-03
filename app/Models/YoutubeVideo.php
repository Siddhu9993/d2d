<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Support\Carbon;
use MongoDB\Laravel\Eloquent\Model;

/**
 * @property string $_id
 * @property string $id
 * @property string $title
 * @property string $description
 * @property string $youtube_url
 * @property string $youtube_id
 * @property string|null $thumbnail_url
 * @property string $category
 * @property bool $is_featured
 * @property bool $is_visible
 * @property int $sort_order
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class YoutubeVideo extends Model
{
    protected $connection = 'mongodb';

    /** @var string */
    protected $collection = 'youtube_videos';

    /**
     * @var list<string>
     */
    protected $fillable = [
        'title',
        'description',
        'youtube_url',
        'youtube_id',
        'thumbnail_url',
        'category',
        'is_featured',
        'is_visible',
        'sort_order',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'is_featured' => 'boolean',
            'is_visible' => 'boolean',
            'sort_order' => 'integer',
            'created_at' => 'datetime',
            'updated_at' => 'datetime',
        ];
    }

    protected static function booted(): void
    {
        $flush = static function (): void {
            \Illuminate\Support\Facades\Cache::forget(\App\Services\YouTubeService::CACHE_KEY_VISIBLE);
            \Illuminate\Support\Facades\Cache::forget(\App\Services\YouTubeService::CACHE_KEY_FEATURED);
        };

        static::saved($flush);
        static::deleted($flush);
    }
}
