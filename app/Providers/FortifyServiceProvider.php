<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Laravel\Fortify\Fortify;

class FortifyServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        Fortify::ignoreRoutes();
    }

    /**
     * Bootstrap any application services.
     *
     * Dream2Dev uses dedicated MongoDB-backed admin authentication routes
     * instead of starter-kit Fortify UI routes or public registration.
     */
    public function boot(): void
    {
        //
    }
}
