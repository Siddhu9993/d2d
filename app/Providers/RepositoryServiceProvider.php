<?php

declare(strict_types=1);

namespace App\Providers;

use App\Repositories\Contracts\ActivityLogRepositoryInterface;
use App\Repositories\Contracts\AdminUserRepositoryInterface;
use App\Repositories\Contracts\BlogPostRepositoryInterface;
use App\Repositories\Contracts\ContactMessageRepositoryInterface;
use App\Repositories\Contracts\CourseRepositoryInterface;
use App\Repositories\Contracts\EnquiryNoteRepositoryInterface;
use App\Repositories\Contracts\EnquiryRepositoryInterface;
use App\Repositories\Contracts\FaqRepositoryInterface;
use App\Repositories\Contracts\MentorProfileRepositoryInterface;
use App\Repositories\Contracts\SiteSettingRepositoryInterface;
use App\Repositories\Contracts\TestimonialRepositoryInterface;
use App\Repositories\Contracts\YoutubeVideoRepositoryInterface;
use App\Repositories\MongoDB\MongoActivityLogRepository;
use App\Repositories\MongoDB\MongoAdminUserRepository;
use App\Repositories\MongoDB\MongoBlogPostRepository;
use App\Repositories\MongoDB\MongoContactMessageRepository;
use App\Repositories\MongoDB\MongoCourseRepository;
use App\Repositories\MongoDB\MongoEnquiryNoteRepository;
use App\Repositories\MongoDB\MongoEnquiryRepository;
use App\Repositories\MongoDB\MongoFaqRepository;
use App\Repositories\MongoDB\MongoMentorProfileRepository;
use App\Repositories\MongoDB\MongoSiteSettingRepository;
use App\Repositories\MongoDB\MongoTestimonialRepository;
use App\Repositories\MongoDB\MongoYoutubeVideoRepository;
use Illuminate\Support\ServiceProvider;

class RepositoryServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->bind(CourseRepositoryInterface::class, MongoCourseRepository::class);
        $this->app->bind(YoutubeVideoRepositoryInterface::class, MongoYoutubeVideoRepository::class);
        $this->app->bind(EnquiryRepositoryInterface::class, MongoEnquiryRepository::class);
        $this->app->bind(EnquiryNoteRepositoryInterface::class, MongoEnquiryNoteRepository::class);
        $this->app->bind(MentorProfileRepositoryInterface::class, MongoMentorProfileRepository::class);
        $this->app->bind(SiteSettingRepositoryInterface::class, MongoSiteSettingRepository::class);
        $this->app->bind(ActivityLogRepositoryInterface::class, MongoActivityLogRepository::class);
        $this->app->bind(AdminUserRepositoryInterface::class, MongoAdminUserRepository::class);
        $this->app->bind(TestimonialRepositoryInterface::class, MongoTestimonialRepository::class);
        $this->app->bind(FaqRepositoryInterface::class, MongoFaqRepository::class);
        $this->app->bind(BlogPostRepositoryInterface::class, MongoBlogPostRepository::class);
        $this->app->bind(ContactMessageRepositoryInterface::class, MongoContactMessageRepository::class);
    }
}
