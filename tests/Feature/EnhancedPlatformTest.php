<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\AdminUser;
use App\Models\BlogPost;
use App\Models\ContactMessage;
use App\Models\Course;
use App\Models\Enquiry;
use App\Models\Faq;
use App\Models\Testimonial;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\Concerns\ResetsMongoCollections;
use Tests\TestCase;

class EnhancedPlatformTest extends TestCase
{
    use ResetsMongoCollections;

    protected function setUp(): void
    {
        parent::setUp();
        $this->resetMongoCollections();
    }

    private function createAdmin(): AdminUser
    {
        return AdminUser::query()->create([
            'name' => 'Siddhesh Thorat',
            'email' => 'admin@dream2dev.in',
            'password' => 'Dream2Dev#Admin99!',
            'role' => 'super_admin',
            'is_active' => true,
        ]);
    }

    public function test_public_blog_and_legal_routes_render_successfully(): void
    {
        BlogPost::query()->create([
            'title' => 'How to Think in Algorithms',
            'slug' => 'how-to-think-in-algorithms',
            'excerpt' => 'Practical problem solving guide for new developers.',
            'content' => 'Break every problem down into inputs, invariants, and edge cases.',
            'category' => 'DSA',
            'tags' => ['DSA', 'Algorithms'],
            'author_name' => 'Siddhesh Thorat',
            'reading_time_minutes' => 4,
            'is_featured' => true,
            'is_published' => true,
            'published_at' => now(),
        ]);

        $this->get('/blog')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('public/blog/index')
                ->has('posts', 1)
            );

        $this->get('/blog/how-to-think-in-algorithms')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('public/blog/show')
                ->where('post.slug', 'how-to-think-in-algorithms')
            );

        $this->get('/privacy-policy')->assertOk();
        $this->get('/terms-and-conditions')->assertOk();
    }

    public function test_public_contact_message_submission_persists_message(): void
    {
        $response = $this->post('/contact-messages', [
            'name' => 'Rohan Kulkarni',
            'email' => 'rohan@example.com',
            'phone' => '9876543210',
            'subject' => 'Batch timing inquiry',
            'message' => 'Could you share weekend mentorship availability in Pune?',
        ]);

        $response->assertRedirect();
        $this->assertSame(1, ContactMessage::query()->count());
    }

    public function test_enhanced_enquiry_stores_optional_fields_reference_code_and_source(): void
    {
        $course = Course::query()->create([
            'title' => 'Full Stack Web Development',
            'slug' => 'full-stack-web-development',
            'category' => 'Web Development',
            'description' => 'Build production-grade full stack web applications with projects.',
            'difficulty' => 'Intermediate',
            'technologies' => ['React', 'Laravel'],
            'syllabus_summary' => ['Frontend', 'Backend'],
            'is_published' => true,
            'is_featured' => true,
            'sort_order' => 1,
        ]);

        $response = $this->post('/enquiries', [
            'full_name' => 'Ananya Deshmukh',
            'email' => 'ananya@example.com',
            'phone' => '+91 9823012345',
            'course_slug' => $course->slug,
            'education' => 'Undergraduate (B.Tech / BCA / B.Sc)',
            'experience_level' => 'Basic Knowledge',
            'preferred_mode' => 'Online',
            'preferred_contact_method' => 'WhatsApp',
            'source_page' => 'course_detail',
            'message' => '',
        ]);

        $response->assertRedirect();
        $response->assertSessionHas('enquiry_success');

        $enquiry = Enquiry::query()->first();
        $this->assertNotNull($enquiry);
        $this->assertStringStartsWith('D2D-', (string) $enquiry->reference_code);
        $this->assertSame('course_detail', $enquiry->source_page);
        $this->assertSame('Online', $enquiry->preferred_mode);
        $this->assertSame('WhatsApp', $enquiry->preferred_contact_method);
    }

    public function test_admin_can_export_enquiries_csv_and_manage_cms_modules(): void
    {
        $admin = $this->createAdmin();

        $course = Course::query()->create([
            'title' => 'Java Programming',
            'slug' => 'java-programming',
            'category' => 'Core Programming',
            'description' => 'Learn object-oriented programming in Java from fundamentals to real projects.',
            'difficulty' => 'Beginner',
            'technologies' => ['Java'],
            'syllabus_summary' => ['OOP', 'Collections'],
            'is_published' => true,
            'is_featured' => true,
            'sort_order' => 1,
        ]);

        Enquiry::query()->create([
            'reference_code' => 'D2D-20261204-TEST',
            'full_name' => 'Karan Patil',
            'email' => 'karan@example.com',
            'phone' => '9988776655',
            'course_id' => (string) $course->id,
            'course_title' => $course->title,
            'course_slug' => $course->slug,
            'source_page' => 'homepage',
            'status' => Enquiry::STATUS_NEW,
            'is_archived' => false,
        ]);

        $this->actingAs($admin, 'admin')
            ->get('/admin/enquiries/export')
            ->assertOk()
            ->assertHeader('content-type', 'text/csv; charset=UTF-8');

        $this->actingAs($admin, 'admin')
            ->delete("/admin/courses/{$course->id}")
            ->assertSessionHasErrors('course');

        $this->actingAs($admin, 'admin')
            ->post('/admin/testimonials', [
                'name' => 'Neha Joshi',
                'course_title' => 'Java Programming',
                'feedback' => 'Clear explanation of object-oriented concepts and real project guidance.',
                'is_published' => true,
                'sort_order' => 1,
            ])
            ->assertRedirect();

        $this->assertSame(1, Testimonial::query()->count());

        $this->actingAs($admin, 'admin')
            ->post('/admin/faqs', [
                'question' => 'Do you provide one-on-one doubt clearing?',
                'answer' => 'Yes, students receive direct mentor support during practical sessions.',
                'category' => 'Mentorship',
                'is_published' => true,
                'sort_order' => 1,
            ])
            ->assertRedirect();

        $this->assertSame(1, Faq::query()->count());
    }
}
