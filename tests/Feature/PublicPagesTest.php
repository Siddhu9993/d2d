<?php

namespace Tests\Feature;

use Database\Seeders\DatabaseSeeder;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\Concerns\ResetsMongoCollections;
use Tests\TestCase;

class PublicPagesTest extends TestCase
{
    use ResetsMongoCollections;

    protected function setUp(): void
    {
        parent::setUp();
        $this->resetMongoCollections();
        $this->seed(DatabaseSeeder::class);
    }

    public function test_homepage_renders_expected_sections_and_props(): void
    {
        $response = $this->get(route('home'));

        $response->assertOk();
        $response->assertInertia(fn (Assert $page) => $page
            ->component('public/home')
            ->where('site.brand_name', 'Dream2Dev')
            ->where('site.tagline', 'Learn. Build. Grow.')
            ->where('site.hero_headline', 'Your Journey From Learner to Developer Starts Here.')
            ->where('mentor.name', 'Siddhesh Thorat')
            ->has('featuredCourses', 4)
            ->has('allCourses', 9)
            ->has('featuredVideos', 3)
        );
    }

    public function test_about_page_renders_story_mission_vision_and_philosophy(): void
    {
        $response = $this->get(route('about'));

        $response->assertOk();
        $response->assertInertia(fn (Assert $page) => $page
            ->component('public/about')
            ->has('site.brand_story')
            ->has('site.mission')
            ->has('site.vision')
            ->has('site.teaching_philosophy')
            ->where('mentor.name', 'Siddhesh Thorat')
        );
    }

    public function test_mentor_page_renders_accurate_profile_without_invented_claims(): void
    {
        $this->assertFileExists(public_path('images/mentor-siddhesh-thorat.jpg'));

        $response = $this->get(route('mentor'));

        $response->assertOk();
        $response->assertInertia(fn (Assert $page) => $page
            ->component('public/mentor')
            ->where('mentor.name', 'Siddhesh Thorat')
            ->where('mentor.designation', 'Founder & Mentor – Dream2Dev')
            ->where('mentor.profile_image_url', '/images/mentor-siddhesh-thorat.jpg')
            ->has('mentor.expertise', 8)
            ->has('mentor.achievements', 0)
        );
    }

    public function test_courses_page_renders_all_nine_initial_courses(): void
    {
        $response = $this->get(route('courses.index'));

        $response->assertOk();
        $response->assertInertia(fn (Assert $page) => $page
            ->component('public/courses/index')
            ->has('courses', 9)
            ->has('categories', 9)
        );
    }

    public function test_course_detail_page_renders_for_valid_slug_and_404_for_missing(): void
    {
        $this->get(route('courses.show', 'java-programming'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('public/courses/show')
                ->where('course.title', 'Java Programming')
                ->where('course.duration', null)
                ->has('course.syllabus_summary')
                ->has('course.learning_outcomes')
                ->has('course.prerequisites')
                ->has('relatedCourses', 3)
            );

        $this->get(route('courses.show', 'non-existent-course'))->assertNotFound();
    }

    public function test_videos_page_renders_validated_youtube_videos(): void
    {
        $response = $this->get(route('videos'));

        $response->assertOk();
        $response->assertInertia(fn (Assert $page) => $page
            ->component('public/videos')
            ->has('videos', 8)
            ->where('videos.0.youtube_id', fn (string $id) => strlen($id) === 11)
        );
    }

    public function test_contact_page_preselects_valid_course_and_ignores_invalid(): void
    {
        $this->get(route('contact', ['course' => 'flutter-development']))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('public/contact')
                ->where('preselectedCourseSlug', 'flutter-development')
                ->has('courses', 9)
            );

        $this->get(route('contact', ['course' => 'invalid-slug']))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('public/contact')
                ->where('preselectedCourseSlug', null)
            );
    }

    public function test_public_pages_do_not_expose_admin_or_login_links(): void
    {
        $routes = [
            route('home'),
            route('about'),
            route('mentor'),
            route('courses.index'),
            route('courses.show', 'java-programming'),
            route('videos'),
            route('contact'),
        ];

        foreach ($routes as $url) {
            $content = $this->get($url)->assertOk()->getContent();
            $this->assertIsString($content);
            $this->assertStringNotContainsString('/admin', $content);
            $this->assertStringNotContainsString('"/login"', $content);
            $this->assertStringNotContainsString('"/register"', $content);
        }
    }
}
