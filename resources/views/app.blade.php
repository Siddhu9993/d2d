@php
    $isAdminRoute = request()->is('admin*');
@endphp
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark' => $isAdminRoute])>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="theme-color" content="{{ $isAdminRoute ? '#0D0D1B' : '#F5F7FC' }}">

        <script>
            (function() {
                @if ($isAdminRoute)
                    document.documentElement.classList.add('dark');
                    document.documentElement.style.colorScheme = 'dark';
                @else
                    document.documentElement.classList.remove('dark');
                    document.documentElement.style.colorScheme = 'light';
                @endif
            })();
        </script>

        <style>
            html, body {
                background-color: {{ $isAdminRoute ? '#0D0D1B' : '#F5F7FC' }};
                color: {{ $isAdminRoute ? '#FFFFFF' : '#111827' }};
            }
        </style>

        <link rel="icon" href="/images/dream2dev-logo.jpg" type="image/jpeg">
        <link rel="apple-touch-icon" href="/images/dream2dev-logo.jpg">
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">

        @fonts

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        <x-inertia::head>
            <title>{{ config('app.name', 'Dream2Dev') }} — Learn. Build. Grow.</title>
        </x-inertia::head>
    </head>
    <body class="{{ $isAdminRoute ? 'bg-[#0D0D1B] text-white' : 'bg-[#F5F7FC] text-[#111827]' }} font-sans antialiased">
        <x-inertia::app />
    </body>
</html>
