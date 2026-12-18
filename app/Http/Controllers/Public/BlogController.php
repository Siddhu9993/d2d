<?php

declare(strict_types=1);

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Services\BlogService;
use App\Services\CourseService;
use Inertia\Inertia;
use Inertia\Response;

class BlogController extends Controller
{
    public function index(BlogService $blogService): Response
    {
        $posts = $blogService->getPublishedForPublic();
        $categories = array_values(array_unique(array_column($posts, 'category')));

        return Inertia::render('public/blog/index', [
            'posts' => $posts,
            'categories' => $categories,
        ]);
    }

    public function show(string $slug, BlogService $blogService, CourseService $courseService): Response
    {
        $post = $blogService->getPublishedBySlug($slug);
        abort_if($post === null, 404);

        return Inertia::render('public/blog/show', [
            'post' => $post,
            'relatedPosts' => $blogService->getRelatedForPublic($slug, (string) $post['category'], 3),
            'featuredCourses' => array_slice($courseService->featuredCourses(), 0, 2),
        ]);
    }
}
