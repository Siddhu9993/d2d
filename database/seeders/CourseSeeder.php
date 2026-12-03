<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Course;
use App\Services\PublicCatalogService;
use Illuminate\Database\Seeder;
use Illuminate\Support\Arr;

class CourseSeeder extends Seeder
{
    public function run(PublicCatalogService $catalog): void
    {
        foreach ($catalog->publishedCourses() as $courseData) {
            $attributes = Arr::except($courseData, ['id']);

            Course::query()->firstOrCreate(
                ['slug' => $attributes['slug']],
                $attributes,
            );
        }
    }
}
