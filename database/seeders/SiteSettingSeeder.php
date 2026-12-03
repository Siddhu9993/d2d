<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\SiteSetting;
use App\Services\PublicCatalogService;
use Illuminate\Database\Seeder;
use Illuminate\Support\Arr;

class SiteSettingSeeder extends Seeder
{
    public function run(PublicCatalogService $catalog): void
    {
        $defaults = Arr::except($catalog->siteSettings(), ['id']);

        SiteSetting::query()->firstOrCreate(
            ['key' => SiteSetting::DEFAULT_KEY],
            $defaults,
        );
    }
}
