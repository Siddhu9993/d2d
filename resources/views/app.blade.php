<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" class="dark">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="theme-color" content="#050609">

        <script>
            (function() {
                document.documentElement.classList.add('dark');
                document.documentElement.style.colorScheme = 'dark';
            })();
        </script>

        <style>
            html, body {
                background-color: #050609;
                color: #FFFFFF;
            }
        </style>

        <link rel="icon" href="/images/dream2dev-logo.jpg" type="image/jpeg">
        <link rel="apple-touch-icon" href="/images/dream2dev-logo.jpg">
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Recursive:CASL,CRSV,MONO,wght@0..1,0..1,0,600..800&display=swap" rel="stylesheet">

        @fonts

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        <x-inertia::head>
            <title>{{ config('app.name', 'Dream2Dev') }} — Learn. Build. Grow.</title>
        </x-inertia::head>
    </head>
    <body class="bg-[#050609] font-sans text-white antialiased">
        <x-inertia::app />
    </body>
</html>
