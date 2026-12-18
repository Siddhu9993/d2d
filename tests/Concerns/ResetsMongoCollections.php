<?php

declare(strict_types=1);

namespace Tests\Concerns;

use Illuminate\Support\Facades\DB;
use MongoDB\Laravel\Connection;

trait ResetsMongoCollections
{
    protected function resetMongoCollections(): void
    {
        /** @var Connection $connection */
        $connection = DB::connection('mongodb');

        $collections = [
            'admin_users',
            'courses',
            'youtube_videos',
            'enquiries',
            'enquiry_notes',
            'mentor_profiles',
            'site_settings',
            'activity_logs',
            'testimonials',
            'faqs',
            'blog_posts',
            'contact_messages',
        ];

        foreach ($collections as $collection) {
            $connection->getCollection($collection)->deleteMany([]);
        }
    }
}
