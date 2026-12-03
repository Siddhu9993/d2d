<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Services\YouTubeService;
use Inertia\Inertia;
use Inertia\Response;

class VideoController extends Controller
{
    public function __invoke(YouTubeService $youTubeService): Response
    {
        $videos = $youTubeService->visibleVideos();
        $categories = array_values(array_unique(array_column($videos, 'category')));

        return Inertia::render('public/videos', [
            'videos' => $videos,
            'featuredVideos' => $youTubeService->featuredVideos(),
            'categories' => $categories,
        ]);
    }
}
