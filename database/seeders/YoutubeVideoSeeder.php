<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\YoutubeVideo;
use App\Services\PublicCatalogService;
use Illuminate\Database\Seeder;
use Illuminate\Support\Arr;

class YoutubeVideoSeeder extends Seeder
{
    public function run(PublicCatalogService $catalog): void
    {
        foreach ($catalog->visibleVideos() as $videoData) {
            $attributes = Arr::except($videoData, ['id']);

            YoutubeVideo::query()->firstOrCreate(
                ['youtube_id' => $attributes['youtube_id']],
                $attributes,
            );
        }
    }
}
