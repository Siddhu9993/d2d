<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\ActivityLog;
use App\Models\AdminUser;
use App\Models\Course;
use App\Models\Enquiry;
use App\Models\EnquiryNote;
use App\Models\YoutubeVideo;
use Inertia\Testing\AssertableInertia as Assert;
use MongoDB\BSON\ObjectId;
use Tests\Concerns\ResetsMongoCollections;
use Tests\TestCase;

class AdminCmsTest extends TestCase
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

    public function test_dashboard_displays_real_database_derived_statistics(): void
    {
        $admin = $this->createAdmin();

        $course = Course::query()->create([
            'title' => 'Java Programming',
            'slug' => 'java-programming',
            'category' => 'Core Programming',
            'description' => 'Learn core Java syntax, OOP design, and collections.',
            'difficulty' => 'Beginner',
            'technologies' => ['Java'],
            'syllabus_summary' => ['OOP Basics'],
            'learning_outcomes' => ['Write clean OOP Java'],
            'prerequisites' => [],
            'is_featured' => true,
            'is_published' => true,
            'sort_order' => 1,
        ]);

        Enquiry::query()->create([
            'full_name' => 'Rohan Patil',
            'phone' => '9876543210',
            'email' => 'rohan@example.com',
            'course_id' => $course->id,
            'course_title' => $course->title,
            'course_slug' => $course->slug,
            'message' => 'Interested in Java batch details.',
            'status' => Enquiry::STATUS_NEW,
            'is_archived' => false,
        ]);

        $this->actingAs($admin, 'admin')
            ->get('/admin')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/dashboard')
                ->where('enquiryStats.total', 1)
                ->where('enquiryStats.new', 1)
                ->where('courseStats.total', 1)
                ->where('courseStats.published', 1));
    }

    public function test_admin_can_manage_enquiries_status_notes_and_archive(): void
    {
        $admin = $this->createAdmin();

        $enquiry = Enquiry::query()->create([
            'full_name' => 'Sneha Kulkarni',
            'phone' => '9988776655',
            'email' => 'sneha@example.com',
            'course_id' => null,
            'course_title' => 'Flutter App Development',
            'course_slug' => 'flutter-app-development',
            'message' => 'Please share course structure.',
            'status' => Enquiry::STATUS_NEW,
            'is_archived' => false,
        ]);

        $this->actingAs($admin, 'admin');

        $this->get('/admin/enquiries?search=Sneha')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/enquiries/index')
                ->has('enquiries.data', 1));

        $this->patch("/admin/enquiries/{$enquiry->id}/status", [
            'status' => Enquiry::STATUS_CONTACTED,
        ])->assertRedirect();

        $this->assertSame(Enquiry::STATUS_CONTACTED, $enquiry->fresh()?->status);

        $this->post("/admin/enquiries/{$enquiry->id}/notes", [
            'note' => 'Spoke over phone and shared syllabus overview.',
        ])->assertRedirect();

        $this->assertCount(1, EnquiryNote::query()->where('enquiry_id', new ObjectId($enquiry->id))->get());

        $this->post("/admin/enquiries/{$enquiry->id}/archive")->assertRedirect();
        $this->assertTrue((bool) $enquiry->fresh()?->is_archived);
    }

    public function test_course_cms_changes_reflect_on_public_pages_and_sitemap(): void
    {
        $admin = $this->createAdmin();
        $this->actingAs($admin, 'admin');

        $this->post('/admin/courses', [
            'title' => 'Data Analytics Foundations',
            'slug' => 'data-analytics-foundations',
            'category' => 'Data Analytics',
            'description' => 'Analyze structured datasets using SQL, spreadsheets, and Python.',
            'difficulty' => 'Beginner',
            'technologies' => ['SQL', 'Python'],
            'syllabus_summary' => ['Querying', 'Cleaning'],
            'learning_outcomes' => ['Query datasets cleanly'],
            'prerequisites' => ['Basic computer literacy'],
            'is_featured' => true,
            'is_published' => true,
            'sort_order' => 1,
        ])->assertRedirect('/admin/courses');

        $course = Course::query()->where('slug', 'data-analytics-foundations')->first();
        $this->assertNotNull($course);

        $this->get('/courses/data-analytics-foundations')->assertOk();
        $this->get('/sitemap.xml')
            ->assertOk()
            ->assertSee('/courses/data-analytics-foundations');

        $this->patch("/admin/courses/{$course->id}/publish")->assertRedirect();
        $this->assertFalse((bool) $course->fresh()?->is_published);
        $this->get('/courses/data-analytics-foundations')->assertNotFound();
    }

    public function test_video_mentor_settings_and_readonly_activity_logs(): void
    {
        $admin = $this->createAdmin();
        $this->actingAs($admin, 'admin');

        $this->from('/admin/videos/create')->post('/admin/videos', [
            'title' => 'Unsafe Video',
            'description' => 'Testing invalid video URL rejection.',
            'youtube_url' => 'https://evil.example.com/embed/abc',
            'category' => 'Java',
            'sort_order' => 1,
        ])->assertSessionHasErrors('youtube_url');

        $this->post('/admin/videos', [
            'title' => 'Dream2Dev Intro Lecture',
            'description' => 'Introduction to structured software engineering concepts.',
            'youtube_url' => 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
            'category' => 'Core Programming',
            'is_visible' => true,
            'is_featured' => true,
            'sort_order' => 1,
        ])->assertRedirect('/admin/videos');

        $this->assertCount(1, YoutubeVideo::query()->where('youtube_id', 'dQw4w9WgXcQ')->get());
        $this->get('/videos')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('public/videos')
                ->has('videos', 1));

        $this->put('/admin/mentor', [
            'name' => 'Siddhesh Thorat',
            'designation' => 'Founder & Lead Coding Mentor',
            'biography' => 'Teaching practical programming and software engineering fundamentals.',
            'expertise' => ['Java', 'Flutter', 'C/C++'],
            'achievements' => [],
            'social_links' => [
                'youtube' => 'https://www.youtube.com/@dream_2_dev',
            ],
        ])->assertRedirect('/admin/mentor');

        $this->put('/admin/settings', [
            'brand_name' => 'Dream2Dev',
            'tagline' => 'Learn. Build. Grow.',
            'hero_headline' => 'Master Programming From First Principles.',
            'hero_subheadline' => 'Build practical coding skills with structured mentorship.',
            'about_summary' => 'Dream2Dev helps learners build real engineering skills.',
            'brand_story' => 'Founded by Siddhesh Thorat to bridge fundamentals and real software builds.',
            'mission' => 'To cultivate deep engineering clarity.',
            'vision' => 'To empower learners to think like engineers.',
            'teaching_philosophy' => 'Concept clarity first, then guided real-world practice.',
            'footer_text' => 'Learn. Build. Grow. with Dream2Dev.',
            'seo_title' => 'Dream2Dev — Coding Education',
            'seo_description' => 'Structured coding courses and mentorship.',
        ])->assertRedirect('/admin/settings');

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('public/home')
                ->where('site.hero_headline', 'Master Programming From First Principles.'));

        $this->get('/admin/activity-logs')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/activity-logs/index'));

        $this->assertGreaterThan(0, ActivityLog::query()->count());
    }
}
