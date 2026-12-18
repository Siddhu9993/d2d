<?php

declare(strict_types=1);

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Services\BlogService;
use App\Services\CourseService;
use Illuminate\Http\Response;

class SitemapController extends Controller
{
    public function __construct(
        private readonly CourseService $courses,
        private readonly BlogService $blog,
    ) {}

    public function __invoke(): Response
    {
        $baseUrl = rtrim((string) config('app.url', 'http://localhost'), '/');

        $staticPaths = [
            ['path' => '/', 'priority' => '1.0', 'changefreq' => 'weekly'],
            ['path' => '/about', 'priority' => '0.8', 'changefreq' => 'monthly'],
            ['path' => '/mentor', 'priority' => '0.8', 'changefreq' => 'monthly'],
            ['path' => '/courses', 'priority' => '0.9', 'changefreq' => 'weekly'],
            ['path' => '/videos', 'priority' => '0.8', 'changefreq' => 'weekly'],
            ['path' => '/blog', 'priority' => '0.8', 'changefreq' => 'weekly'],
            ['path' => '/contact', 'priority' => '0.8', 'changefreq' => 'monthly'],
            ['path' => '/privacy-policy', 'priority' => '0.4', 'changefreq' => 'yearly'],
            ['path' => '/terms-and-conditions', 'priority' => '0.4', 'changefreq' => 'yearly'],
        ];

        $urls = [];
        foreach ($staticPaths as $entry) {
            $urls[] = [
                'loc' => $baseUrl.$entry['path'],
                'lastmod' => null,
                'changefreq' => $entry['changefreq'],
                'priority' => $entry['priority'],
            ];
        }

        foreach ($this->courses->publishedCourses() as $course) {
            $slug = is_string($course['slug'] ?? null) ? $course['slug'] : '';
            if ($slug === '') {
                continue;
            }

            $urls[] = [
                'loc' => $baseUrl.'/courses/'.rawurlencode($slug),
                'lastmod' => is_string($course['updated_at'] ?? null) ? $course['updated_at'] : null,
                'changefreq' => 'weekly',
                'priority' => '0.8',
            ];
        }

        foreach ($this->blog->getPublishedForPublic() as $post) {
            $slug = is_string($post['slug'] ?? null) ? $post['slug'] : '';
            if ($slug === '') {
                continue;
            }

            $urls[] = [
                'loc' => $baseUrl.'/blog/'.rawurlencode($slug),
                'lastmod' => is_string($post['updated_at'] ?? null) ? $post['updated_at'] : null,
                'changefreq' => 'weekly',
                'priority' => '0.7',
            ];
        }

        $xmlLines = [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ];

        foreach ($urls as $item) {
            $xmlLines[] = '  <url>';
            $xmlLines[] = '    <loc>'.e($item['loc']).'</loc>';
            if ($item['lastmod'] !== null) {
                $xmlLines[] = '    <lastmod>'.e($item['lastmod']).'</lastmod>';
            }
            $xmlLines[] = '    <changefreq>'.e($item['changefreq']).'</changefreq>';
            $xmlLines[] = '    <priority>'.e($item['priority']).'</priority>';
            $xmlLines[] = '  </url>';
        }

        $xmlLines[] = '</urlset>';

        return response(implode("\n", $xmlLines), 200, [
            'Content-Type' => 'application/xml; charset=UTF-8',
        ]);
    }
}
