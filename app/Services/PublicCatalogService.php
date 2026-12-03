<?php

namespace App\Services;

use App\Support\YoutubeUrl;

/**
 * Provides structured initial public catalog content for Phase 2.
 * Phase 3 replaces the backing store with MongoDB Atlas repositories while
 * keeping the same controller and Inertia prop contracts.
 */
class PublicCatalogService
{
    /**
     * @return array<string, mixed>
     */
    public function siteSettings(): array
    {
        return [
            'id' => 'site-settings-default',
            'brand_name' => 'Dream2Dev',
            'tagline' => 'Learn. Build. Grow.',
            'hero_headline' => 'Your Journey From Learner to Developer Starts Here.',
            'hero_subheadline' => 'Learn programming, master technology, build real-world projects, and prepare yourself for the future of tech with Dream2Dev.',
            'about_summary' => 'Dream2Dev is a coding and technology education brand founded by Siddhesh Thorat to help learners move from foundational syntax to practical software development.',
            'brand_story' => 'Many aspiring developers learn syntax in isolation yet feel stuck when asked to design an application, trace bugs, or structure real code. Dream2Dev was created to bridge that gap through clear fundamentals, logical problem solving, and practical project building.',
            'mission' => 'To help learners build deep conceptual clarity, disciplined problem-solving habits, and practical engineering skills across programming, mobile apps, data, and AI.',
            'vision' => 'To empower aspiring developers to think like engineers, build reliable software, and keep growing in an evolving technology landscape.',
            'teaching_philosophy' => 'Every concept is introduced from why it exists to how it works under the hood, reinforced through step-by-step coding walkthroughs and practical builds.',
            'contact_email' => null,
            'contact_phone' => null,
            'contact_location' => null,
            'instagram_url' => 'https://www.instagram.com/dream_2_dev',
            'youtube_url' => 'https://www.youtube.com/@dream_2_dev',
            'footer_text' => 'Helping learners transition from foundational programming concepts to real-world software development.',
            'seo_title' => 'Dream2Dev — Learn. Build. Grow.',
            'seo_description' => 'Learn programming, master core technology, build real-world projects, and grow from learner to developer with Dream2Dev by Siddhesh Thorat.',
            'seo_og_image_url' => '/images/dream2dev-logo.jpg',
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function mentorProfile(): array
    {
        return [
            'id' => 'mentor-siddhesh-thorat',
            'name' => 'Siddhesh Thorat',
            'designation' => 'Founder & Mentor – Dream2Dev',
            'biography' => 'Siddhesh Thorat is the Founder and Mentor at Dream2Dev, focused on helping students and aspiring developers build strong fundamentals and practical software development skills across core languages, mobile development, databases, analytics, and artificial intelligence.',
            'profile_image_url' => '/images/mentor-siddhesh-thorat.jpg',
            'expertise' => [
                'Java',
                'C and C++',
                'Flutter Development',
                'Data Structures and Algorithms',
                'SQL',
                'Data Analytics',
                'Artificial Intelligence',
                'Software Development',
            ],
            'achievements' => [],
            'social_links' => [
                'youtube' => 'https://www.youtube.com/@dream_2_dev',
                'instagram' => 'https://www.instagram.com/dream_2_dev',
                'linkedin' => null,
                'github' => null,
                'website' => null,
            ],
        ];
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function publishedCourses(): array
    {
        return [
            [
                'id' => 'course-java-programming',
                'title' => 'Java Programming',
                'slug' => 'java-programming',
                'category' => 'Java Programming',
                'description' => 'Master Java from JVM internals and object-oriented design to exception handling, collections, and clean backend-ready application structure.',
                'thumbnail_url' => null,
                'difficulty' => 'Beginner',
                'technologies' => ['Java', 'JDK / JVM', 'OOP', 'Collections Framework', 'File I/O'],
                'syllabus_summary' => [
                    'JVM, JRE, JDK architecture and execution model',
                    'Data types, operators, control flow, and modular methods',
                    'Object-Oriented Programming: encapsulation, inheritance, polymorphism, abstraction',
                    'Exception handling, Generics, and the Java Collections Framework',
                    'Streams, Lambda expressions, and structured console/file mini-projects',
                ],
                'learning_outcomes' => [
                    'Explain how Java source code compiles to bytecode and runs on the JVM',
                    'Write clean, modular object-oriented Java classes and interfaces',
                    'Apply collections, generics, and exception handling in real applications',
                ],
                'prerequisites' => [
                    'No prior programming experience required; basic computer literacy is enough',
                ],
                'duration' => null,
                'is_featured' => true,
                'is_published' => true,
                'sort_order' => 1,
            ],
            [
                'id' => 'course-c-cpp',
                'title' => 'C and C++',
                'slug' => 'c-and-c-plus-plus',
                'category' => 'C and C++',
                'description' => 'Build strong programming intuition with memory management, pointers, modular C programming, and modern C++ with the Standard Template Library.',
                'thumbnail_url' => null,
                'difficulty' => 'Beginner',
                'technologies' => ['C', 'C++', 'Pointers & Memory', 'STL', 'Object-Oriented C++'],
                'syllabus_summary' => [
                    'Compilation pipeline, variables, loops, and functions in C',
                    'Pointers, arrays, strings, dynamic memory allocation, and structs',
                    'Transitioning to C++: references, classes, constructors, and RAII',
                    'Inheritance, polymorphism, templates, and operator overloading',
                    'Standard Template Library (vectors, maps, sets, algorithms)',
                ],
                'learning_outcomes' => [
                    'Trace stack vs heap memory, pointers, and references confidently',
                    'Build modular C programs and object-oriented C++ applications',
                    'Use STL containers and algorithms effectively for problem solving',
                ],
                'prerequisites' => [
                    'No prior coding background required; curiosity and willingness to practice logic',
                ],
                'duration' => null,
                'is_featured' => false,
                'is_published' => true,
                'sort_order' => 2,
            ],
            [
                'id' => 'course-dsa',
                'title' => 'Data Structures and Algorithms',
                'slug' => 'data-structures-and-algorithms',
                'category' => 'Data Structures and Algorithms',
                'description' => 'Develop systematic problem-solving fluency through complexity analysis, core linear and non-linear structures, recursion, and algorithmic patterns.',
                'thumbnail_url' => null,
                'difficulty' => 'Intermediate',
                'technologies' => ['Time & Space Complexity', 'Recursion', 'Trees & Graphs', 'Dynamic Programming', 'Java / C++'],
                'syllabus_summary' => [
                    'Asymptotic notation, time-space tradeoffs, and mathematical foundations',
                    'Arrays, two pointers, sliding window, and hashing techniques',
                    'Linked lists, stacks, queues, and monotonic structures',
                    'Recursion, backtracking, binary search, and divide-and-conquer',
                    'Trees, heaps, graphs, greedy strategies, and dynamic programming',
                ],
                'learning_outcomes' => [
                    'Analyze time and space complexity using Big-O notation',
                    'Select the right data structure for a given problem constraint',
                    'Implement recursive, graph, tree, and dynamic programming solutions cleanly',
                ],
                'prerequisites' => [
                    'Basic familiarity with loops, functions, and arrays in Java or C/C++',
                ],
                'duration' => null,
                'is_featured' => true,
                'is_published' => true,
                'sort_order' => 3,
            ],
            [
                'id' => 'course-flutter',
                'title' => 'Flutter Development',
                'slug' => 'flutter-development',
                'category' => 'Flutter Development',
                'description' => 'Design and build responsive cross-platform mobile applications with Dart, clean widget composition, state management, and REST API integration.',
                'thumbnail_url' => null,
                'difficulty' => 'Intermediate',
                'technologies' => ['Flutter', 'Dart', 'State Management', 'REST APIs', 'Responsive UI'],
                'syllabus_summary' => [
                    'Dart language essentials, null safety, and async programming',
                    'Widget tree architecture, layouts, navigation, and custom themes',
                    'Forms, input validation, and clean component separation',
                    'State management patterns and HTTP API consumption',
                    'Local persistence, debugging, and build preparation',
                ],
                'learning_outcomes' => [
                    'Build responsive multi-screen mobile UIs using Flutter widgets',
                    'Manage application state and asynchronous REST API responses cleanly',
                    'Structure maintainable Dart/Flutter codebases for Android and iOS',
                ],
                'prerequisites' => [
                    'Foundational understanding of variables, functions, and OOP concepts',
                ],
                'duration' => null,
                'is_featured' => true,
                'is_published' => true,
                'sort_order' => 4,
            ],
            [
                'id' => 'course-sql-dbms',
                'title' => 'SQL and Database Management',
                'slug' => 'sql-and-database-management',
                'category' => 'SQL and Database Management',
                'description' => 'Learn relational schema design, normalization, analytical SQL queries, indexing, transactions, and database performance thinking.',
                'thumbnail_url' => null,
                'difficulty' => 'Beginner',
                'technologies' => ['SQL', 'Schema Design', 'Normalization', 'Indexing', 'Transactions'],
                'syllabus_summary' => [
                    'Relational data modeling, keys, constraints, and ER diagrams',
                    'Normalization forms and preventing data anomalies',
                    'Joins, subqueries, CTEs, and window functions',
                    'Indexes, query execution plans, and query optimization',
                    'ACID properties, transactions, and concurrency basics',
                ],
                'learning_outcomes' => [
                    'Design normalized relational database schemas with clear foreign-key integrity',
                    'Write multi-table joins, aggregations, CTEs, and window queries',
                    'Understand how indexes and transactions affect correctness and latency',
                ],
                'prerequisites' => [
                    'No prior database experience required',
                ],
                'duration' => null,
                'is_featured' => false,
                'is_published' => true,
                'sort_order' => 5,
            ],
            [
                'id' => 'course-data-analytics',
                'title' => 'Data Analytics',
                'slug' => 'data-analytics',
                'category' => 'Data Analytics',
                'description' => 'Turn raw datasets into clear insights using Python data pipelines, SQL querying, exploratory analysis, and structured visual reporting.',
                'thumbnail_url' => null,
                'difficulty' => 'Beginner',
                'technologies' => ['Python', 'SQL', 'Pandas', 'Data Visualization', 'EDA'],
                'syllabus_summary' => [
                    'Analytical problem framing and data cleaning workflows',
                    'Data wrangling and aggregation with Python and Pandas',
                    'Exploratory Data Analysis (EDA) and statistical summaries',
                    'Querying analytical datasets with SQL',
                    'Building clear visual reports and KPI summaries',
                ],
                'learning_outcomes' => [
                    'Clean, transform, and summarize real-world tabular datasets',
                    'Combine SQL and Python/Pandas to answer business and product questions',
                    'Communicate findings clearly through well-chosen charts and summaries',
                ],
                'prerequisites' => [
                    'Basic spreadsheet or programming familiarity is helpful but not mandatory',
                ],
                'duration' => null,
                'is_featured' => false,
                'is_published' => true,
                'sort_order' => 6,
            ],
            [
                'id' => 'course-data-science',
                'title' => 'Data Science',
                'slug' => 'data-science',
                'category' => 'Data Science',
                'description' => 'Bridge applied statistics, feature engineering, and classical machine learning models to solve data-driven problems rigorously.',
                'thumbnail_url' => null,
                'difficulty' => 'Intermediate',
                'technologies' => ['Python', 'Statistics', 'NumPy & Pandas', 'Scikit-Learn', 'Feature Engineering'],
                'syllabus_summary' => [
                    'Probability distributions, hypothesis testing, and inferential statistics',
                    'Feature engineering, encoding, and data preprocessing pipelines',
                    'Supervised learning: regression, classification, and tree ensembles',
                    'Unsupervised learning: clustering and dimensionality reduction',
                    'Model evaluation metrics, cross-validation, and overfitting control',
                ],
                'learning_outcomes' => [
                    'Apply statistical reasoning and exploratory diagnostics before modeling',
                    'Build reproducible preprocessing and Scikit-Learn training pipelines',
                    'Evaluate models rigorously using appropriate validation strategies',
                ],
                'prerequisites' => [
                    'Basic Python familiarity and high-school mathematics',
                ],
                'duration' => null,
                'is_featured' => false,
                'is_published' => true,
                'sort_order' => 7,
            ],
            [
                'id' => 'course-ai',
                'title' => 'Artificial Intelligence',
                'slug' => 'artificial-intelligence',
                'category' => 'Artificial Intelligence',
                'description' => 'Understand modern AI from search and neural foundations to LLM application engineering, prompt workflows, retrieval pipelines, and evaluation.',
                'thumbnail_url' => null,
                'difficulty' => 'Intermediate',
                'technologies' => ['Python', 'Machine Learning', 'Neural Networks', 'LLM Workflows', 'RAG'],
                'syllabus_summary' => [
                    'Foundations of intelligent agents, search, and representation',
                    'Neural networks, backpropagation, and deep learning basics',
                    'Transformer architecture concepts and modern foundation models',
                    'Building AI-powered apps with structured outputs and retrieval (RAG)',
                    'Evaluation, latency considerations, and safety guardrails',
                ],
                'learning_outcomes' => [
                    'Understand how neural networks and transformer-based models operate conceptually',
                    'Design practical LLM and retrieval-augmented workflows in Python',
                    'Evaluate AI application quality, failure modes, and latency tradeoffs',
                ],
                'prerequisites' => [
                    'Working knowledge of Python and basic data handling concepts',
                ],
                'duration' => null,
                'is_featured' => true,
                'is_published' => true,
                'sort_order' => 8,
            ],
            [
                'id' => 'course-system-design',
                'title' => 'System Design',
                'slug' => 'system-design',
                'category' => 'System Design',
                'description' => 'Architect scalable, resilient backend systems by mastering load balancing, caching, database partitioning, message queues, and tradeoffs.',
                'thumbnail_url' => null,
                'difficulty' => 'Advanced',
                'technologies' => ['Distributed Systems', 'Caching', 'Load Balancing', 'Database Scaling', 'Messaging'],
                'syllabus_summary' => [
                    'Scalability fundamentals: latency, throughput, and availability',
                    'API design, reverse proxies, CDNs, and load balancing strategies',
                    'SQL vs NoSQL selection, replication, partitioning, and indexing',
                    'Distributed caching, rate limiting, and asynchronous queues',
                    'End-to-end architecture case studies and failure-mode analysis',
                ],
                'learning_outcomes' => [
                    'Reason clearly about system bottlenecks, replication, and consistency tradeoffs',
                    'Design APIs, caching layers, and asynchronous worker architectures',
                    'Structure end-to-end backend system diagrams with clear failure recovery',
                ],
                'prerequisites' => [
                    'Experience building backend applications and working with databases',
                ],
                'duration' => null,
                'is_featured' => false,
                'is_published' => true,
                'sort_order' => 9,
            ],
        ];
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function featuredCourses(): array
    {
        return array_values(array_filter(
            $this->publishedCourses(),
            static fn (array $course): bool => (bool) ($course['is_featured'] ?? false),
        ));
    }

    /**
     * @return array<string, mixed>|null
     */
    public function findPublishedCourseBySlug(string $slug): ?array
    {
        foreach ($this->publishedCourses() as $course) {
            if ($course['slug'] === $slug) {
                return $course;
            }
        }

        return null;
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function relatedCourses(string $excludeSlug, int $limit = 3): array
    {
        $filtered = array_values(array_filter(
            $this->publishedCourses(),
            static fn (array $course): bool => $course['slug'] !== $excludeSlug,
        ));

        return array_slice($filtered, 0, $limit);
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function visibleVideos(): array
    {
        $rawVideos = [
            [
                'id' => 'video-java-lecture-11',
                'title' => 'Java Programming Lecture 11 | Nested if-else & else-if Ladder | Decision Making – Part 2',
                'description' => 'Learn multi-branch decision making in Java using nested if-else blocks and clean else-if ladders with practical walkthroughs.',
                'youtube_url' => 'https://www.youtube.com/watch?v=xJQ8bGd9ATw',
                'category' => 'Java Programming',
                'is_featured' => true,
                'is_visible' => true,
                'sort_order' => 1,
            ],
            [
                'id' => 'video-java-lecture-10',
                'title' => 'Java Programming Lecture 10 | if & if-else Statements Explained | Decision Making – Part 1',
                'description' => 'Understand conditional execution flow in Java with clear control-flow diagrams and beginner-friendly examples.',
                'youtube_url' => 'https://www.youtube.com/watch?v=nPjI_ShU1tQ',
                'category' => 'Java Programming',
                'is_featured' => true,
                'is_visible' => true,
                'sort_order' => 2,
            ],
            [
                'id' => 'video-java-lecture-9',
                'title' => 'Java Programming Lecture 9 | Operators & Expressions – Ternary, Bitwise & Shift Operators',
                'description' => 'Explore ternary expressions, bitwise logic, and shift operators in Java with step-by-step binary evaluation.',
                'youtube_url' => 'https://www.youtube.com/watch?v=AiSI59vj45c',
                'category' => 'Java Programming',
                'is_featured' => true,
                'is_visible' => true,
                'sort_order' => 3,
            ],
            [
                'id' => 'video-java-lecture-8',
                'title' => 'Java Programming Lecture 8 | Assignment, Increment (++) & Decrement (--) Operators',
                'description' => 'Master pre-increment, post-increment, compound assignments, and common evaluation pitfalls in Java expressions.',
                'youtube_url' => 'https://www.youtube.com/watch?v=Yl9Frq8jB_Y',
                'category' => 'Java Programming',
                'is_featured' => false,
                'is_visible' => true,
                'sort_order' => 4,
            ],
            [
                'id' => 'video-java-lecture-7',
                'title' => 'Java Programming Lecture 7 | Relational & Logical Operators',
                'description' => 'Combine boolean conditions effectively using relational comparisons, logical AND/OR/NOT, and short-circuit evaluation.',
                'youtube_url' => 'https://www.youtube.com/watch?v=qMFHRJ1Blt4',
                'category' => 'Java Programming',
                'is_featured' => false,
                'is_visible' => true,
                'sort_order' => 5,
            ],
            [
                'id' => 'video-java-lecture-6',
                'title' => 'Java Operators & Expressions | Arithmetic, Integer Division & Type Promotion',
                'description' => 'Demystify Java arithmetic operators, integer truncation, modulus behavior, and automatic type promotion rules.',
                'youtube_url' => 'https://www.youtube.com/watch?v=FWz3GGA_JyU',
                'category' => 'Java Programming',
                'is_featured' => false,
                'is_visible' => true,
                'sort_order' => 6,
            ],
            [
                'id' => 'video-java-lecture-5',
                'title' => 'Java Variables, Constants & Data Types | Complete Java Course',
                'description' => 'Learn how Java stores data in primitive types, declares immutable constants, and enforces static type safety.',
                'youtube_url' => 'https://www.youtube.com/watch?v=kmS41EAEdQA',
                'category' => 'Java Programming',
                'is_featured' => false,
                'is_visible' => true,
                'sort_order' => 7,
            ],
            [
                'id' => 'video-java-lecture-4',
                'title' => 'Java Bytecode Explained | JVM, JRE, JDK & VS Code Setup',
                'description' => 'See how Java achieves platform independence through bytecode, JVM execution, and a clean local VS Code setup.',
                'youtube_url' => 'https://www.youtube.com/watch?v=NJXszUbzzW4',
                'category' => 'Core Foundations',
                'is_featured' => false,
                'is_visible' => true,
                'sort_order' => 8,
            ],
        ];

        $validated = [];
        foreach ($rawVideos as $video) {
            $youtubeId = YoutubeUrl::parseId($video['youtube_url']);
            if ($youtubeId === null) {
                continue;
            }

            $video['youtube_id'] = $youtubeId;
            $video['thumbnail_url'] = YoutubeUrl::thumbnailUrl($video['youtube_url']);
            $validated[] = $video;
        }

        return $validated;
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function featuredVideos(): array
    {
        return array_values(array_filter(
            $this->visibleVideos(),
            static fn (array $video): bool => (bool) ($video['is_featured'] ?? false),
        ));
    }
}
