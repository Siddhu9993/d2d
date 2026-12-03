<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\ActivityLog;
use App\Models\Course;
use App\Models\Enquiry;
use App\Models\EnquiryNote;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Support\Facades\RateLimiter;
use MongoDB\BSON\ObjectId;
use Tests\Concerns\ResetsMongoCollections;
use Tests\TestCase;

class EnquirySubmissionTest extends TestCase
{
    use ResetsMongoCollections;

    protected function setUp(): void
    {
        parent::setUp();
        $this->resetMongoCollections();
        $this->seed(DatabaseSeeder::class);
        RateLimiter::clear('enquiry|127.0.0.1');
    }

    public function test_student_can_submit_valid_enquiry_and_persists_to_mongodb(): void
    {
        $course = Course::query()->where('slug', 'java-programming')->firstOrFail();

        $response = $this->from(route('contact'))
            ->post(route('enquiries.store'), [
                'full_name' => 'Aarav Kulkarni',
                'phone' => '+91 98765-43210',
                'email' => 'AARAV@Example.com',
                'course_slug' => 'java-programming',
                'message' => 'I want to build strong Java and OOP fundamentals.',
                'website_url' => '',
            ]);

        $response->assertRedirect(route('contact'));
        $response->assertSessionHas('enquiry_success');

        $enquiry = Enquiry::query()->first();
        $this->assertNotNull($enquiry);
        $this->assertSame('Aarav Kulkarni', $enquiry->full_name);
        $this->assertSame('+919876543210', $enquiry->phone);
        $this->assertSame('aarav@example.com', $enquiry->email);
        $this->assertSame((string) $course->id, $enquiry->course_id);
        $this->assertSame('Java Programming', $enquiry->course_title);
        $this->assertSame('java-programming', $enquiry->course_slug);
        $this->assertSame(Enquiry::STATUS_NEW, $enquiry->status);
        $this->assertFalse($enquiry->is_archived);

        $log = ActivityLog::query()->where('action', 'enquiry.submitted')->first();
        $this->assertNotNull($log);
        $this->assertSame((string) $enquiry->id, $log->subject_id);
    }

    public function test_enquiry_validation_rejects_invalid_inputs_and_honeypot(): void
    {
        $response = $this->from(route('contact'))
            ->post(route('enquiries.store'), [
                'full_name' => 'A',
                'phone' => '123',
                'email' => 'not-an-email',
                'course_slug' => 'java-programming',
                'message' => 'Short',
                'website_url' => 'https://spam-bot.example',
            ]);

        $response->assertRedirect(route('contact'));
        $response->assertSessionHasErrors([
            'full_name',
            'phone',
            'email',
            'message',
            'website_url',
        ]);
        $this->assertSame(0, Enquiry::query()->count());
    }

    public function test_enquiry_rejects_nonexistent_and_unpublished_courses(): void
    {
        $this->from(route('contact'))
            ->post(route('enquiries.store'), [
                'full_name' => 'Meera Patil',
                'phone' => '9876543210',
                'email' => 'meera@example.com',
                'course_slug' => 'non-existent-course',
                'message' => 'Checking invalid course rejection.',
            ])
            ->assertSessionHasErrors(['course_slug']);

        $course = Course::query()->where('slug', 'system-design')->firstOrFail();
        $course->is_published = false;
        $course->save();

        $this->from(route('contact'))
            ->post(route('enquiries.store'), [
                'full_name' => 'Meera Patil',
                'phone' => '9876543210',
                'email' => 'meera@example.com',
                'course_slug' => 'system-design',
                'message' => 'Trying to submit to an unpublished course.',
            ])
            ->assertSessionHasErrors(['course_slug']);

        $this->assertSame(0, Enquiry::query()->count());
    }

    public function test_enquiry_prevents_duplicate_submissions_within_window(): void
    {
        $payload = [
            'full_name' => 'Karan Mehta',
            'phone' => '9876501234',
            'email' => 'karan@example.com',
            'course_slug' => 'flutter-development',
            'message' => 'Interested in building cross-platform mobile apps.',
        ];

        $this->from(route('contact'))->post(route('enquiries.store'), $payload)
            ->assertRedirect(route('contact'))
            ->assertSessionHas('enquiry_success');

        $this->from(route('contact'))->post(route('enquiries.store'), $payload)
            ->assertRedirect(route('contact'))
            ->assertSessionHasErrors(['email']);

        $this->assertSame(1, Enquiry::query()->count());
    }

    public function test_enquiry_submission_is_rate_limited(): void
    {
        $courses = [
            'java-programming',
            'c-and-c-plus-plus',
            'data-structures-and-algorithms',
            'flutter-development',
            'sql-and-database-management',
        ];

        foreach ($courses as $index => $slug) {
            $this->post(route('enquiries.store'), [
                'full_name' => "Student {$index}",
                'phone' => "987654321{$index}",
                'email' => "student{$index}@example.com",
                'course_slug' => $slug,
                'message' => 'Submitting legitimate test enquiry number '.$index,
            ])->assertRedirect();
        }

        $this->post(route('enquiries.store'), [
            'full_name' => 'Rate Limited Student',
            'phone' => '9876543299',
            'email' => 'ratelimited@example.com',
            'course_slug' => 'artificial-intelligence',
            'message' => 'This 6th request within one minute should be throttled.',
        ])->assertTooManyRequests();
    }

    public function test_enquiry_preserves_historical_course_title_snapshot(): void
    {
        $this->post(route('enquiries.store'), [
            'full_name' => 'Neha Sharma',
            'phone' => '9123456789',
            'email' => 'neha@example.com',
            'course_slug' => 'data-science',
            'message' => 'Interested in the Data Science track syllabus.',
        ])->assertSessionHas('enquiry_success');

        $course = Course::query()->where('slug', 'data-science')->firstOrFail();
        $course->title = 'Applied Data Science v2';
        $course->save();

        $enquiry = Enquiry::query()->firstOrFail();
        $this->assertSame('Data Science', $enquiry->course_title);
        $this->assertSame('data-science', $enquiry->course_slug);
    }

    public function test_internal_enquiry_notes_and_hashes_are_never_exposed_publicly(): void
    {
        $enquiry = Enquiry::query()->create([
            'full_name' => 'Private Student',
            'phone' => '9876543210',
            'email' => 'private@example.com',
            'course_id' => (string) new ObjectId,
            'course_title' => 'Java Programming',
            'course_slug' => 'java-programming',
            'message' => 'Confidential enquiry message.',
            'status' => Enquiry::STATUS_NEW,
            'is_archived' => false,
            'dedup_hash' => 'secret-dedup-hash',
            'source_ip_hash' => 'secret-ip-hash',
        ]);

        EnquiryNote::query()->create([
            'enquiry_id' => $enquiry->id,
            'admin_user_id' => (string) new ObjectId,
            'admin_name' => 'Siddhesh Thorat',
            'note' => 'TOP_SECRET_INTERNAL_ADMIN_NOTE',
        ]);

        $serializedEnquiry = $enquiry->toArray();
        $this->assertArrayNotHasKey('dedup_hash', $serializedEnquiry);
        $this->assertArrayNotHasKey('source_ip_hash', $serializedEnquiry);

        foreach ([route('home'), route('courses.index'), route('contact')] as $publicUrl) {
            $content = (string) $this->get($publicUrl)->assertOk()->getContent();
            $this->assertStringNotContainsString('TOP_SECRET_INTERNAL_ADMIN_NOTE', $content);
            $this->assertStringNotContainsString('private@example.com', $content);
        }
    }
}
