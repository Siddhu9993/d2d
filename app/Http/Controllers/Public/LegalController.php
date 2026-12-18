<?php

declare(strict_types=1);

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Services\SiteSettingsService;
use Inertia\Inertia;
use Inertia\Response;

class LegalController extends Controller
{
    public function privacy(SiteSettingsService $siteSettings): Response
    {
        return Inertia::render('public/privacy-policy', [
            'site' => $siteSettings->getSettings(),
        ]);
    }

    public function terms(SiteSettingsService $siteSettings): Response
    {
        return Inertia::render('public/terms', [
            'site' => $siteSettings->getSettings(),
        ]);
    }
}
