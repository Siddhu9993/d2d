<?php

declare(strict_types=1);

namespace App\Repositories\MongoDB;

use Illuminate\Support\Facades\DB;
use MongoDB\Laravel\Connection;

class MongoIndexManager
{
    /**
     * Create or verify all indexes across Dream2Dev MongoDB collections.
     *
     * @return array<string, list<string>>
     */
    public function ensureAll(): array
    {
        /** @var Connection $connection */
        $connection = DB::connection('mongodb');

        $definitions = [
            'admin_users' => [
                [['email' => 1], ['unique' => true, 'name' => 'idx_admin_email_unique']],
                [['is_active' => 1], ['name' => 'idx_admin_active']],
            ],
            'courses' => [
                [['slug' => 1], ['unique' => true, 'name' => 'idx_courses_slug_unique']],
                [['is_published' => 1, 'sort_order' => 1], ['name' => 'idx_courses_published_order']],
                [['is_published' => 1, 'is_featured' => 1, 'sort_order' => 1], ['name' => 'idx_courses_published_featured_order']],
                [['is_featured' => 1], ['name' => 'idx_courses_featured']],
                [['category' => 1], ['name' => 'idx_courses_category']],
                [['difficulty' => 1], ['name' => 'idx_courses_difficulty']],
            ],
            'youtube_videos' => [
                [['youtube_id' => 1], ['unique' => true, 'name' => 'idx_videos_youtube_id_unique']],
                [['is_visible' => 1, 'sort_order' => 1], ['name' => 'idx_videos_visible_order']],
                [['is_visible' => 1, 'is_featured' => 1, 'sort_order' => 1], ['name' => 'idx_videos_visible_featured_order']],
                [['is_featured' => 1], ['name' => 'idx_videos_featured']],
                [['category' => 1], ['name' => 'idx_videos_category']],
            ],
            'enquiries' => [
                [['status' => 1, 'created_at' => -1], ['name' => 'idx_enquiries_status_created']],
                [['course_id' => 1], ['name' => 'idx_enquiries_course_id']],
                [['email' => 1], ['name' => 'idx_enquiries_email']],
                [['phone' => 1], ['name' => 'idx_enquiries_phone']],
                [['is_archived' => 1, 'created_at' => -1], ['name' => 'idx_enquiries_archived_created']],
                [['dedup_hash' => 1, 'created_at' => -1], ['name' => 'idx_enquiries_dedup_window']],
            ],
            'enquiry_notes' => [
                [['enquiry_id' => 1, 'created_at' => -1], ['name' => 'idx_enquiry_notes_enquiry_created']],
            ],
            'mentor_profiles' => [
                [['key' => 1], ['unique' => true, 'name' => 'idx_mentor_key_unique']],
            ],
            'site_settings' => [
                [['key' => 1], ['unique' => true, 'name' => 'idx_site_settings_key_unique']],
            ],
            'activity_logs' => [
                [['created_at' => -1], ['name' => 'idx_activity_logs_created_desc']],
                [['action' => 1, 'created_at' => -1], ['name' => 'idx_activity_logs_action_created']],
                [['subject_type' => 1, 'subject_id' => 1, 'created_at' => -1], ['name' => 'idx_activity_logs_subject_created']],
                [['admin_user_id' => 1], ['name' => 'idx_activity_logs_admin']],
            ],
            'testimonials' => [
                [['is_published' => 1, 'sort_order' => 1], ['name' => 'idx_testimonials_published_order']],
            ],
            'faqs' => [
                [['is_published' => 1, 'sort_order' => 1], ['name' => 'idx_faqs_published_order']],
            ],
            'blog_posts' => [
                [['slug' => 1], ['unique' => true, 'name' => 'idx_blog_posts_slug_unique']],
                [['is_published' => 1, 'published_at' => -1], ['name' => 'idx_blog_posts_published_desc']],
                [['category' => 1], ['name' => 'idx_blog_posts_category']],
            ],
            'contact_messages' => [
                [['status' => 1, 'created_at' => -1], ['name' => 'idx_contact_messages_status_created']],
            ],
        ];

        $created = [];

        foreach ($definitions as $collectionName => $indexes) {
            $collection = $connection->getCollection($collectionName);
            $created[$collectionName] = [];

            foreach ($indexes as [$keys, $options]) {
                $created[$collectionName][] = $collection->createIndex($keys, $options);
            }
        }

        return $created;
    }
}
