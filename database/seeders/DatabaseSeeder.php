<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Repositories\MongoDB\MongoIndexManager;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(MongoIndexManager $indexManager): void
    {
        $indexManager->ensureAll();

        $this->call([
            SiteSettingSeeder::class,
            MentorProfileSeeder::class,
            CourseSeeder::class,
            YoutubeVideoSeeder::class,
            FaqSeeder::class,
            BlogPostSeeder::class,
        ]);
    }
}
