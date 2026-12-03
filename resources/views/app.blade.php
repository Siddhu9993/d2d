<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" class="dark">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="theme-color" content="#0D0D1B">

        <script>
            (function() {
                document.documentElement.classList.add('dark');
                document.documentElement.style.colorScheme = 'dark';
            })();
        </script>

        <style>
            html, body {
                background-color: #0D0D1B;
                color: #FFFFFF;
            }
        </style>

        <link rel="icon" href="/images/dream2dev-logo.jpg" type="image/jpeg">
        <link rel="apple-touch-icon" href="/images/dream2dev-logo.jpg">

        @fonts

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        <x-inertia::head>
            <title>{{ config('app.name', 'Dream2Dev') }} — Learn. Build. Grow.</title>
        </x-inertia::head>
    </head>
    <body class="bg-[#0D0D1B] font-sans text-white antialiased">
        <x-inertia::app />
    </body>
</html>
