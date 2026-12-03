<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Services\CourseService;
use App\Services\MentorService;
use Inertia\Inertia;
use Inertia\Response;

class MentorController extends Controller
{
    public function __invoke(MentorService $mentors, CourseService $courses): Response
    {
        return Inertia::render('public/mentor', [
            'mentor' => $mentors->getProfile(),
            'featuredCourses' => $courses->featuredCourses(),
        ]);
    }
}
