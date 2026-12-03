<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\MentorProfile;
use App\Services\PublicCatalogService;
use Illuminate\Database\Seeder;
use Illuminate\Support\Arr;

class MentorProfileSeeder extends Seeder
{
    public function run(PublicCatalogService $catalog): void
    {
        $defaults = Arr::except($catalog->mentorProfile(), ['id']);

        MentorProfile::query()->firstOrCreate(
            ['key' => MentorProfile::PRIMARY_KEY],
            $defaults,
        );
    }
}
