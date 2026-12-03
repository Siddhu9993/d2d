<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Services\CourseService;
use App\Services\MentorService;
use App\Services\SiteSettingsService;
use App\Services\YouTubeService;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(
        SiteSettingsService $siteSettings,
        MentorService $mentors,
        CourseService $courses,
        YouTubeService $videos,
    ): Response {
        return Inertia::render('public/home', [
            'site' => $siteSettings->getSettings(),
            'mentor' => $mentors->getProfile(),
            'featuredCourses' => $courses->featuredCourses(),
            'allCourses' => $courses->publishedCourses(),
            'featuredVideos' => $videos->featuredVideos(),
        ]);
    }
}
