<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\BlogPost;
use Illuminate\Database\Seeder;

class BlogPostSeeder extends Seeder
{
    public function run(): void
    {
        if (BlogPost::query()->count() > 0) {
            return;
        }

        $posts = [
            [
                'title' => 'Understanding Java Memory Model: Stack vs Heap Explained',
                'slug' => 'java-memory-model-stack-vs-heap',
                'excerpt' => 'Learn how local primitives, object references, and garbage-collected heap allocations work in Java so you can write predictable code.',
                'content' => "## Why Memory Models Matter\n\nWhen you write Java code, understanding *where* variables and objects live makes debugging and performance tuning dramatically clearer.\n\n### Stack Memory\n- Stores method call frames, local primitive values, and object references.\n- Follows Last-In-First-Out (LIFO) allocation and is automatically reclaimed when a method returns.\n\n### Heap Memory\n- Stores all class instances and arrays created with `new`.\n- Shared across threads and managed by the JVM Garbage Collector.\n\n### Key Takeaway\nPassing an object reference to a method passes a copy of the pointer on the stack, pointing to the same object on the heap.",
                'category' => 'Java',
                'tags' => ['Java', 'JVM', 'Fundamentals'],
                'featured_image_url' => null,
                'author_name' => 'Siddhesh Thorat',
                'reading_time_minutes' => 4,
                'is_featured' => true,
                'is_published' => true,
                'seo_title' => 'Java Memory Model: Stack vs Heap | Dream2Dev Blog',
                'seo_description' => 'A practical guide to Stack vs Heap memory in Java for aspiring software developers.',
                'published_at' => now()->subDays(5),
            ],
            [
                'title' => 'Clean Architecture Principles for Flutter Applications',
                'slug' => 'clean-architecture-for-flutter-apps',
                'excerpt' => 'Separate UI widgets, state management, and data repositories in Flutter to keep your mobile codebase testable and maintainable.',
                'content' => "## Structuring Scalable Flutter Apps\n\nAs mobile apps grow beyond a few screens, mixing API calls directly inside `StatefulWidget` makes maintenance difficult.\n\n### Recommended Layers\n1. **Presentation Layer:** Widgets, screens, and UI state controllers.\n2. **Domain / Logic Layer:** Business rules and pure Dart use cases.\n3. **Data Layer:** REST/GraphQL clients, local storage, and model serialization.\n\n### Benefits\nEach layer can be tested independently without spinning up the full widget tree.",
                'category' => 'Flutter',
                'tags' => ['Flutter', 'Dart', 'Architecture'],
                'featured_image_url' => null,
                'author_name' => 'Siddhesh Thorat',
                'reading_time_minutes' => 3,
                'is_featured' => true,
                'is_published' => true,
                'seo_title' => 'Clean Architecture for Flutter Apps | Dream2Dev Blog',
                'seo_description' => 'Learn how to organize Flutter apps into Presentation, Domain, and Data layers.',
                'published_at' => now()->subDays(3),
            ],
            [
                'title' => 'How Database Indexes Speed Up SQL Queries',
                'slug' => 'how-database-indexes-speed-up-sql',
                'excerpt' => 'Understand B-Tree indexes, selectivity, and why indexing every column blindly can slow down writes.',
                'content' => "## Beyond SELECT *\n\nWithout an index, a database performs a full collection or table scan to find matching rows.\n\n### What an Index Does\nAn index maintains a sorted B-Tree lookup structure on selected columns, allowing `O(log n)` lookups instead of `O(n)` scans.\n\n### Tradeoffs to Remember\n- Indexes speed up `WHERE`, `JOIN`, and `ORDER BY`.\n- Every additional index adds write overhead on `INSERT` and `UPDATE`.\n- Always profile queries before adding composite indexes.",
                'category' => 'Databases',
                'tags' => ['SQL', 'Indexing', 'Backend'],
                'featured_image_url' => null,
                'author_name' => 'Siddhesh Thorat',
                'reading_time_minutes' => 3,
                'is_featured' => false,
                'is_published' => true,
                'seo_title' => 'How Database Indexes Speed Up SQL Queries | Dream2Dev Blog',
                'seo_description' => 'Learn B-Tree indexing fundamentals and query optimization tradeoffs in SQL.',
                'published_at' => now()->subDay(),
            ],
        ];

        foreach ($posts as $post) {
            BlogPost::query()->create($post);
        }
    }
}
