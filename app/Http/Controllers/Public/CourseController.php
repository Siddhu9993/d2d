<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Services\CourseService;
use App\Services\FaqService;
use App\Services\MentorService;
use Inertia\Inertia;
use Inertia\Response;

class CourseController extends Controller
{
    public function index(CourseService $courseService): Response
    {
        $courses = $courseService->publishedCourses();
        $categories = array_values(array_unique(array_column($courses, 'category')));

        return Inertia::render('public/courses/index', [
            'courses' => $courses,
            'categories' => $categories,
        ]);
    }

    public function show(
        string $slug,
        CourseService $courseService,
        MentorService $mentorService,
        FaqService $faqService,
    ): Response {
        $course = $courseService->findPublishedBySlug($slug);

        abort_if($course === null, 404);

        return Inertia::render('public/courses/show', [
            'course' => $course,
            'relatedCourses' => $courseService->relatedPublishedCourses($slug, 3),
            'mentor' => $mentorService->getProfile(),
            'faqs' => $faqService->getPublishedForPublic(),
        ]);
    }
}
