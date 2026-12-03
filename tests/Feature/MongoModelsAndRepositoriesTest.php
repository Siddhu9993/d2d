<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\ActivityLog;
use App\Models\AdminUser;
use App\Models\Course;
use App\Models\Enquiry;
use App\Models\EnquiryNote;
use App\Models\MentorProfile;
use App\Models\SiteSetting;
use App\Models\YoutubeVideo;
use App\Repositories\Contracts\CourseRepositoryInterface;
use App\Repositories\Contracts\EnquiryNoteRepositoryInterface;
use App\Repositories\Contracts\EnquiryRepositoryInterface;
use App\Repositories\Contracts\YoutubeVideoRepositoryInterface;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Support\Facades\Hash;
use InvalidArgumentException;
use MongoDB\BSON\ObjectId;
use Tests\Concerns\ResetsMongoCollections;
use Tests\TestCase;

class MongoModelsAndRepositoriesTest extends TestCase
{
    use ResetsMongoCollections;

    protected function setUp(): void
    {
        parent::setUp();
        $this->resetMongoCollections();
    }

    public function test_creates_and_retrieves_all_eight_mongodb_models_with_object_ids(): void
    {
        $admin = AdminUser::query()->create([
            'name' => 'Siddhesh Thorat',
            'email' => 'admin@dream2dev.test',
            'password' => 'StrongPassword123!',
            'role' => 'super_admin',
            'is_active' => true,
        ]);

        $this->assertTrue(Hash::check('StrongPassword123!', $admin->password));
        $this->assertArrayNotHasKey('password', $admin->toArray());

        $course = Course::query()->create([
            'title' => 'Java Programming',
            'slug' => 'java-programming',
            'category' => 'Java Programming',
            'description' => 'Core Java curriculum.',
            'difficulty' => 'Beginner',
            'technologies' => ['Java'],
            'syllabus_summary' => ['JVM basics'],
            'learning_outcomes' => ['Write OOP Java'],
            'prerequisites' => ['None'],
            'is_featured' => true,
            'is_published' => true,
            'sort_order' => 1,
        ]);

        $video = YoutubeVideo::query()->create([
            'title' => 'Java Lecture 11',
            'description' => 'Decision making in Java.',
            'youtube_url' => 'https://www.youtube.com/watch?v=xJQ8bGd9ATw',
            'youtube_id' => 'xJQ8bGd9ATw',
            'category' => 'Java Programming',
            'is_featured' => true,
            'is_visible' => true,
            'sort_order' => 1,
        ]);

        $mentor = MentorProfile::query()->create([
            'key' => MentorProfile::PRIMARY_KEY,
            'name' => 'Siddhesh Thorat',
            'designation' => 'Founder & Mentor – Dream2Dev',
            'biography' => 'Mentor bio.',
            'expertise' => ['Java'],
            'achievements' => [],
            'social_links' => ['youtube' => 'https://www.youtube.com/@dream_2_dev'],
        ]);

        $settings = SiteSetting::query()->create([
            'key' => SiteSetting::DEFAULT_KEY,
            'brand_name' => 'Dream2Dev',
            'tagline' => 'Learn. Build. Grow.',
            'hero_headline' => 'Your Journey From Learner to Developer Starts Here.',
            'hero_subheadline' => 'Learn programming with Dream2Dev.',
            'about_summary' => 'About Dream2Dev',
            'brand_story' => 'Story',
            'mission' => 'Mission',
            'vision' => 'Vision',
            'teaching_philosophy' => 'Philosophy',
            'footer_text' => 'Footer',
        ]);

        $enquiry = Enquiry::query()->create([
            'full_name' => 'Test Student',
            'phone' => '+919876543210',
            'email' => 'student@example.com',
            'course_id' => $course->id,
            'course_title' => $course->title,
            'course_slug' => $course->slug,
            'message' => 'Interested in Java programming.',
            'status' => Enquiry::STATUS_NEW,
            'is_archived' => false,
        ]);

        $note = EnquiryNote::query()->create([
            'enquiry_id' => $enquiry->id,
            'admin_user_id' => $admin->id,
            'admin_name' => $admin->name,
            'note' => 'Called student, requested evening callback.',
        ]);

        $log = ActivityLog::query()->create([
            'admin_user_id' => $admin->id,
            'admin_email' => $admin->email,
            'action' => 'enquiry.note_added',
            'subject_type' => 'enquiry',
            'subject_id' => (string) $enquiry->id,
            'description' => 'Added follow-up note.',
            'metadata' => ['note_id' => (string) $note->id],
        ]);

        $this->assertNotNull($course->created_at);
        $this->assertNotNull($video->created_at);
        $this->assertNotNull($mentor->created_at);
        $this->assertNotNull($settings->created_at);
        $this->assertNotNull($log->created_at);
        $this->assertSame((string) $course->id, $enquiry->course_id);
        $this->assertSame((string) $enquiry->id, $note->enquiry_id);
        $this->assertSame((string) $course->id, (string) $enquiry->course?->id);
        $this->assertCount(1, $enquiry->notes);
        $this->assertCount(1, $course->enquiries);
        $this->assertInstanceOf(ObjectId::class, $enquiry->getRawOriginal('course_id'));
        $this->assertInstanceOf(ObjectId::class, $note->getRawOriginal('enquiry_id'));
        $this->assertInstanceOf(ObjectId::class, $note->getRawOriginal('admin_user_id'));

        $eagerEnquiry = Enquiry::with('notes')->findOrFail($enquiry->id);
        $this->assertTrue($eagerEnquiry->relationLoaded('notes'));
        $this->assertCount(1, $eagerEnquiry->notes);

        $eagerCourse = Course::with('enquiries')->findOrFail($course->id);
        $this->assertTrue($eagerCourse->relationLoaded('enquiries'));
        $this->assertCount(1, $eagerCourse->enquiries);

        $createdViaRelation = $enquiry->notes()->create([
            'admin_user_id' => null,
            'admin_name' => 'Siddhesh Thorat',
            'note' => 'Second internal note created via relation.',
        ]);
        $this->assertNull($createdViaRelation->admin_user_id);
        $this->assertNull($createdViaRelation->getRawOriginal('admin_user_id'));
        $this->assertCount(2, $enquiry->fresh()->notes);

        $otherEnquiry = Enquiry::query()->create([
            'full_name' => 'Unrelated Student',
            'phone' => '+919876540000',
            'email' => 'unrelated@example.com',
            'course_id' => null,
            'course_title' => 'General Enquiry',
            'course_slug' => null,
            'message' => 'Testing nullable course_id.',
            'status' => Enquiry::STATUS_NEW,
            'is_archived' => false,
        ]);
        $this->assertNull($otherEnquiry->course_id);
        $this->assertNull($otherEnquiry->getRawOriginal('course_id'));

        $unrelatedNote = $otherEnquiry->notes()->create([
            'admin_user_id' => $admin->id,
            'admin_name' => $admin->name,
            'note' => 'Note on other enquiry should remain untouched.',
        ]);

        $enquiry->notes()->delete();
        $this->assertCount(0, $enquiry->fresh()->notes);
        $this->assertCount(1, $otherEnquiry->fresh()->notes);
        $this->assertNotNull(EnquiryNote::query()->find($unrelatedNote->id));
    }

    public function test_nullable_object_id_cast_rejects_invalid_strings(): void
    {
        $this->expectException(InvalidArgumentException::class);

        new Enquiry([
            'full_name' => 'Invalid Id Test',
            'course_id' => 'not-a-valid-24-char-hex-objectid',
        ]);
    }

    public function test_repositories_handle_crud_filtering_and_aggregations(): void
    {
        $this->seed(DatabaseSeeder::class);

        $courseRepo = app(CourseRepositoryInterface::class);
        $videoRepo = app(YoutubeVideoRepositoryInterface::class);
        $enquiryRepo = app(EnquiryRepositoryInterface::class);
        $noteRepo = app(EnquiryNoteRepositoryInterface::class);

        $published = $courseRepo->getPublished();
        $this->assertCount(9, $published);
        $this->assertCount(8, $videoRepo->getVisible());

        $java = $courseRepo->findPublishedBySlug('java-programming');
        $this->assertNotNull($java);
        $this->assertNull($courseRepo->findById('not-an-object-id'));

        $e1 = $enquiryRepo->create([
            'full_name' => 'Rohan Deshmukh',
            'phone' => '+919800000001',
            'email' => 'rohan@example.com',
            'course_id' => $java->id,
            'course_title' => $java->title,
            'course_slug' => $java->slug,
            'message' => 'Looking for Java details.',
            'status' => Enquiry::STATUS_NEW,
            'is_archived' => false,
        ]);

        $e2 = $enquiryRepo->create([
            'full_name' => 'Priya Joshi',
            'phone' => '+919800000002',
            'email' => 'priya@example.com',
            'course_id' => $java->id,
            'course_title' => $java->title,
            'course_slug' => $java->slug,
            'message' => 'Want to join next batch.',
            'status' => Enquiry::STATUS_INTERESTED,
            'is_archived' => false,
        ]);

        $search = $enquiryRepo->filterForAdmin(['search' => 'Rohan']);
        $this->assertCount(1, $search);
        $this->assertSame((string) $e1->id, (string) $search->first()?->id);

        $statusCounts = $enquiryRepo->statusCounts();
        $this->assertSame(2, $statusCounts['total']);
        $this->assertSame(1, $statusCounts[Enquiry::STATUS_NEW]);
        $this->assertSame(1, $statusCounts[Enquiry::STATUS_INTERESTED]);

        $courseStats = $enquiryRepo->courseStatistics();
        $this->assertSame('Java Programming', $courseStats[0]['course_title']);
        $this->assertSame(2, $courseStats[0]['total']);

        $noteRepo->create([
            'enquiry_id' => $e2->id,
            'admin_user_id' => (string) new ObjectId,
            'admin_name' => 'Siddhesh Thorat',
            'note' => 'Internal note',
        ]);
        $this->assertCount(1, $noteRepo->forEnquiry((string) $e2->id));
    }

    public function test_seeders_are_idempotent_and_do_not_overwrite_admin_edits(): void
    {
        $this->seed(DatabaseSeeder::class);

        $course = Course::query()->where('slug', 'java-programming')->firstOrFail();
        $course->title = 'Java Programming (Admin Customized)';
        $course->save();

        $settings = SiteSetting::query()->where('key', SiteSetting::DEFAULT_KEY)->firstOrFail();
        $settings->contact_email = 'admissions@dream2dev.in';
        $settings->save();

        $this->seed(DatabaseSeeder::class);

        $this->assertSame(9, Course::query()->count());
        $this->assertSame(8, YoutubeVideo::query()->count());
        $this->assertSame(1, MentorProfile::query()->count());
        $this->assertSame(1, SiteSetting::query()->count());

        $this->assertSame(
            'Java Programming (Admin Customized)',
            Course::query()->where('slug', 'java-programming')->firstOrFail()->title,
        );
        $this->assertSame(
            'admissions@dream2dev.in',
            SiteSetting::query()->where('key', SiteSetting::DEFAULT_KEY)->firstOrFail()->contact_email,
        );
    }
}
