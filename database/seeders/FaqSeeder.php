<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Faq;
use Illuminate\Database\Seeder;

class FaqSeeder extends Seeder
{
    public function run(): void
    {
        if (Faq::query()->count() > 0) {
            return;
        }

        $items = [
            [
                'question' => 'What is Dream2Dev?',
                'answer' => 'Dream2Dev is a programming education platform founded by Siddhesh Thorat, focused on helping students understand core programming concepts, build practical projects, and grow with confidence.',
                'category' => 'General',
                'is_published' => true,
                'sort_order' => 1,
            ],
            [
                'question' => 'Which courses are available?',
                'answer' => 'Dream2Dev covers Java Programming, C and C++, Data Structures and Algorithms, Flutter Development, SQL and Database Management, Data Analytics, Data Science, Artificial Intelligence, and System Design.',
                'category' => 'Courses',
                'is_published' => true,
                'sort_order' => 2,
            ],
            [
                'question' => 'Do I need prior programming experience?',
                'answer' => 'Foundational tracks such as Java Programming and C and C++ start from core fundamentals and step-by-step logic. Intermediate and advanced tracks list their specific prerequisites on the course detail page.',
                'category' => 'Prerequisites',
                'is_published' => true,
                'sort_order' => 3,
            ],
            [
                'question' => 'How do I get details about course fees, batch schedule, and duration?',
                'answer' => 'Dream2Dev is an enquiry-based learning platform. Submit your details through the Student Enquiry form with your preferred track, and our team will share the latest schedule, duration, and fee information directly.',
                'category' => 'Enquiry',
                'is_published' => true,
                'sort_order' => 4,
            ],
            [
                'question' => 'What learning modes and teaching languages are supported?',
                'answer' => 'You can indicate your preference for Online, Offline, or Both in the enquiry form. Concepts are explained clearly in Marathi + English for deeper comprehension.',
                'category' => 'Learning Mode',
                'is_published' => true,
                'sort_order' => 5,
            ],
            [
                'question' => 'Does Dream2Dev include mentor guidance?',
                'answer' => 'Yes. Tracks are guided directly by Siddhesh Thorat with concept-first explanations, code walkthroughs, and practical project feedback.',
                'category' => 'Mentorship',
                'is_published' => true,
                'sort_order' => 6,
            ],
        ];

        foreach ($items as $item) {
            Faq::query()->create($item);
        }
    }
}
