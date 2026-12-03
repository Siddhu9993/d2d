<?php

namespace App\Providers;

use Carbon\CarbonImmutable;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->configureDefaults();
        $this->configureRateLimiters();
    }

    protected function configureRateLimiters(): void
    {
        RateLimiter::for('enquiry', function (Request $request): array {
            $key = (string) ($request->ip() ?? 'unknown');

            return [
                Limit::perMinute(5)->by($key),
                Limit::perHour(15)->by($key),
            ];
        });

        RateLimiter::for('admin-login', function (Request $request): array {
            $ip = (string) ($request->ip() ?? 'unknown');
            $email = mb_strtolower(trim((string) $request->input('email', '')));

            return [
                Limit::perMinute(5)->by($email.'|'.$ip),
                Limit::perMinute(15)->by('ip:'.$ip),
            ];
        });

        RateLimiter::for('admin-two-factor', function (Request $request): array {
            $ip = (string) ($request->ip() ?? 'unknown');
            $pendingAdminId = (string) $request->session()->get('admin_auth.login_id', 'guest');

            return [
                Limit::perMinute(5)->by($pendingAdminId.'|'.$ip),
                Limit::perMinute(15)->by('ip:'.$ip),
            ];
        });
    }

    /**
     * Configure default behaviors for production-ready applications.
     */
    protected function configureDefaults(): void
    {
        Date::use(CarbonImmutable::class);

        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        Password::defaults(fn (): ?Password => app()->isProduction()
            ? Password::min(12)
                ->mixedCase()
                ->letters()
                ->numbers()
                ->symbols()
                ->uncompromised()
            : null,
        );
    }
}
