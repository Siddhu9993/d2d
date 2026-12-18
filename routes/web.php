<?php

use App\Http\Controllers\Admin\AdminActivityLogController;
use App\Http\Controllers\Admin\AdminAuthController;
use App\Http\Controllers\Admin\AdminBlogController;
use App\Http\Controllers\Admin\AdminContactMessageController;
use App\Http\Controllers\Admin\AdminCourseController;
use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\Admin\AdminEnquiryController;
use App\Http\Controllers\Admin\AdminFaqController;
use App\Http\Controllers\Admin\AdminMentorController;
use App\Http\Controllers\Admin\AdminSecurityController;
use App\Http\Controllers\Admin\AdminSiteSettingsController;
use App\Http\Controllers\Admin\AdminTestimonialController;
use App\Http\Controllers\Admin\AdminTwoFactorChallengeController;
use App\Http\Controllers\Admin\AdminVideoController;
use App\Http\Controllers\Public\AboutController;
use App\Http\Controllers\Public\BlogController;
use App\Http\Controllers\Public\ContactController;
use App\Http\Controllers\Public\ContactMessageController;
use App\Http\Controllers\Public\CourseController;
use App\Http\Controllers\Public\EnquiryController;
use App\Http\Controllers\Public\HomeController;
use App\Http\Controllers\Public\LegalController;
use App\Http\Controllers\Public\MentorController;
use App\Http\Controllers\Public\SitemapController;
use App\Http\Controllers\Public\VideoController;
use Illuminate\Support\Facades\Route;

Route::get('/', HomeController::class)->name('home');
Route::get('/about', AboutController::class)->name('about');
Route::get('/mentor', MentorController::class)->name('mentor');
Route::get('/courses', [CourseController::class, 'index'])->name('courses.index');
Route::get('/courses/{slug}', [CourseController::class, 'show'])->name('courses.show');
Route::get('/videos', VideoController::class)->name('videos');
Route::get('/blog', [BlogController::class, 'index'])->name('blog.index');
Route::get('/blog/{slug}', [BlogController::class, 'show'])->name('blog.show');
Route::get('/contact', ContactController::class)->name('contact');
Route::get('/privacy-policy', [LegalController::class, 'privacy'])->name('privacy');
Route::get('/terms-and-conditions', [LegalController::class, 'terms'])->name('terms');
Route::get('/sitemap.xml', SitemapController::class)->name('sitemap');
Route::post('/enquiries', [EnquiryController::class, 'store'])
    ->middleware('throttle:enquiry')
    ->name('enquiries.store');
Route::post('/contact-messages', [ContactMessageController::class, 'store'])
    ->middleware('throttle:enquiry')
    ->name('contact-messages.store');

Route::prefix('admin')->name('admin.')->group(function (): void {
    Route::middleware('admin.guest')->group(function (): void {
        Route::get('/login', [AdminAuthController::class, 'showLogin'])
            ->name('login');
        Route::post('/login', [AdminAuthController::class, 'login'])
            ->middleware('throttle:admin-login')
            ->name('login.store');

        Route::get('/two-factor-challenge', [AdminTwoFactorChallengeController::class, 'show'])
            ->name('two-factor.challenge');
        Route::post('/two-factor-challenge', [AdminTwoFactorChallengeController::class, 'verify'])
            ->middleware('throttle:admin-two-factor')
            ->name('two-factor.verify');
    });

    Route::middleware('admin.auth')->group(function (): void {
        Route::get('/', AdminDashboardController::class)->name('dashboard');
        Route::post('/logout', [AdminAuthController::class, 'logout'])->name('logout');

        // Enquiries CMS
        Route::get('/enquiries', [AdminEnquiryController::class, 'index'])->name('enquiries.index');
        Route::get('/enquiries/export', [AdminEnquiryController::class, 'export'])->name('enquiries.export');
        Route::get('/enquiries/{id}', [AdminEnquiryController::class, 'show'])->name('enquiries.show');
        Route::patch('/enquiries/{id}/status', [AdminEnquiryController::class, 'updateStatus'])
            ->name('enquiries.status');
        Route::post('/enquiries/{id}/notes', [AdminEnquiryController::class, 'storeNote'])
            ->name('enquiries.notes.store');
        Route::post('/enquiries/{id}/archive', [AdminEnquiryController::class, 'archive'])
            ->name('enquiries.archive');
        Route::post('/enquiries/{id}/unarchive', [AdminEnquiryController::class, 'unarchive'])
            ->name('enquiries.unarchive');
        Route::delete('/enquiries/{id}', [AdminEnquiryController::class, 'destroy'])
            ->name('enquiries.destroy');

        // Courses CMS
        Route::get('/courses', [AdminCourseController::class, 'index'])->name('courses.index');
        Route::get('/courses/create', [AdminCourseController::class, 'create'])->name('courses.create');
        Route::post('/courses', [AdminCourseController::class, 'store'])->name('courses.store');
        Route::get('/courses/{id}/edit', [AdminCourseController::class, 'edit'])->name('courses.edit');
        Route::match(['put', 'post'], '/courses/{id}', [AdminCourseController::class, 'update'])
            ->name('courses.update');
        Route::patch('/courses/{id}/publish', [AdminCourseController::class, 'togglePublish'])
            ->name('courses.toggle-publish');
        Route::patch('/courses/{id}/featured', [AdminCourseController::class, 'toggleFeatured'])
            ->name('courses.toggle-featured');
        Route::delete('/courses/{id}', [AdminCourseController::class, 'destroy'])->name('courses.destroy');

        // YouTube Videos CMS
        Route::get('/videos', [AdminVideoController::class, 'index'])->name('videos.index');
        Route::get('/videos/create', [AdminVideoController::class, 'create'])->name('videos.create');
        Route::post('/videos', [AdminVideoController::class, 'store'])->name('videos.store');
        Route::get('/videos/{id}/edit', [AdminVideoController::class, 'edit'])->name('videos.edit');
        Route::put('/videos/{id}', [AdminVideoController::class, 'update'])->name('videos.update');
        Route::patch('/videos/{id}/visibility', [AdminVideoController::class, 'toggleVisibility'])
            ->name('videos.toggle-visibility');
        Route::patch('/videos/{id}/featured', [AdminVideoController::class, 'toggleFeatured'])
            ->name('videos.toggle-featured');
        Route::delete('/videos/{id}', [AdminVideoController::class, 'destroy'])->name('videos.destroy');

        // Mentor Profile & Site Settings CMS
        Route::get('/mentor', [AdminMentorController::class, 'edit'])->name('mentor.edit');
        Route::match(['put', 'post'], '/mentor', [AdminMentorController::class, 'update'])->name('mentor.update');

        Route::get('/settings', [AdminSiteSettingsController::class, 'edit'])->name('settings.edit');
        Route::match(['put', 'post'], '/settings', [AdminSiteSettingsController::class, 'update'])
            ->name('settings.update');

        // Testimonials CMS
        Route::get('/testimonials', [AdminTestimonialController::class, 'index'])->name('testimonials.index');
        Route::post('/testimonials', [AdminTestimonialController::class, 'store'])->name('testimonials.store');
        Route::match(['put', 'post'], '/testimonials/{id}', [AdminTestimonialController::class, 'update'])->name('testimonials.update');
        Route::delete('/testimonials/{id}', [AdminTestimonialController::class, 'destroy'])->name('testimonials.destroy');

        // FAQs CMS
        Route::get('/faqs', [AdminFaqController::class, 'index'])->name('faqs.index');
        Route::post('/faqs', [AdminFaqController::class, 'store'])->name('faqs.store');
        Route::put('/faqs/{id}', [AdminFaqController::class, 'update'])->name('faqs.update');
        Route::delete('/faqs/{id}', [AdminFaqController::class, 'destroy'])->name('faqs.destroy');

        // Technical Blog CMS
        Route::get('/blog', [AdminBlogController::class, 'index'])->name('blog.index');
        Route::get('/blog/create', [AdminBlogController::class, 'create'])->name('blog.create');
        Route::post('/blog', [AdminBlogController::class, 'store'])->name('blog.store');
        Route::get('/blog/{id}/edit', [AdminBlogController::class, 'edit'])->name('blog.edit');
        Route::match(['put', 'post'], '/blog/{id}', [AdminBlogController::class, 'update'])->name('blog.update');
        Route::delete('/blog/{id}', [AdminBlogController::class, 'destroy'])->name('blog.destroy');

        // Contact Messages CMS
        Route::get('/messages', [AdminContactMessageController::class, 'index'])->name('messages.index');
        Route::patch('/messages/{id}/status', [AdminContactMessageController::class, 'updateStatus'])->name('messages.status');
        Route::delete('/messages/{id}', [AdminContactMessageController::class, 'destroy'])->name('messages.destroy');

        // Read-only Activity Logs
        Route::get('/activity-logs', [AdminActivityLogController::class, 'index'])->name('activity-logs.index');

        // Security & 2FA
        Route::get('/security', [AdminSecurityController::class, 'index'])->name('security');
        Route::post('/security/two-factor', [AdminSecurityController::class, 'storeTwoFactor'])
            ->name('security.two-factor.store');
        Route::delete('/security/two-factor/pending', [AdminSecurityController::class, 'cancelTwoFactor'])
            ->name('security.two-factor.cancel');
        Route::post('/security/two-factor/confirm', [AdminSecurityController::class, 'confirmTwoFactor'])
            ->middleware('throttle:admin-two-factor')
            ->name('security.two-factor.confirm');
        Route::post('/security/two-factor/recovery-codes', [AdminSecurityController::class, 'regenerateRecoveryCodes'])
            ->name('security.two-factor.recovery-codes');
        Route::delete('/security/two-factor', [AdminSecurityController::class, 'destroyTwoFactor'])
            ->middleware('throttle:admin-two-factor')
            ->name('security.two-factor.destroy');
    });
});
