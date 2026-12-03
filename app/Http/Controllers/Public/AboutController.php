<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Services\MentorService;
use App\Services\SiteSettingsService;
use Inertia\Inertia;
use Inertia\Response;

class AboutController extends Controller
{
    public function __invoke(SiteSettingsService $siteSettings, MentorService $mentors): Response
    {
        return Inertia::render('public/about', [
            'site' => $siteSettings->getSettings(),
            'mentor' => $mentors->getProfile(),
        ]);
    }
}
