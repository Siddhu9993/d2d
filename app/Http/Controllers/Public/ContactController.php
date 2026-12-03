<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Services\CourseService;
use App\Services\SiteSettingsService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ContactController extends Controller
{
    public function __invoke(
        Request $request,
        SiteSettingsService $siteSettings,
        CourseService $courseService,
    ): Response {
        $courses = $courseService->publishedCourses();
        $requestedCourse = $request->query('course');
        $preselectedSlug = null;

        if (is_string($requestedCourse) && $requestedCourse !== '') {
            $matched = $courseService->findPublishedBySlug($requestedCourse);
            if ($matched !== null) {
                $preselectedSlug = $matched['slug'];
            }
        }

        return Inertia::render('public/contact', [
            'site' => $siteSettings->getSettings(),
            'courses' => $courses,
            'preselectedCourseSlug' => $preselectedSlug,
        ]);
    }
}
