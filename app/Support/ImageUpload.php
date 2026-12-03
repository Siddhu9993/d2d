<?php

declare(strict_types=1);

namespace App\Support;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ImageUpload
{
    private const ALLOWED_FOLDERS = [
        'courses' => 'uploads/courses',
        'mentor' => 'uploads/mentor',
        'seo' => 'uploads/seo',
    ];

    /**
     * Store a validated uploaded image on the public disk and return its safe local URL.
     */
    public static function storePublicImage(UploadedFile $file, string $folder): string
    {
        $targetFolder = self::ALLOWED_FOLDERS[$folder] ?? 'uploads/misc';
        $extension = strtolower($file->guessExtension() ?: $file->extension() ?: 'jpg');

        if (! in_array($extension, ['jpg', 'jpeg', 'png', 'webp'], true)) {
            $extension = 'jpg';
        }

        $filename = Str::uuid()->toString().'.'.$extension;
        $storedPath = $file->storeAs($targetFolder, $filename, 'public');

        return '/storage/'.ltrim((string) $storedPath, '/');
    }

    public static function deleteLocalUploadIfOwned(?string $url): void
    {
        if (! is_string($url) || ! str_starts_with($url, '/storage/uploads/')) {
            return;
        }

        $relativePath = ltrim(substr($url, strlen('/storage/')), '/');

        if ($relativePath !== '' && Storage::disk('public')->exists($relativePath)) {
            Storage::disk('public')->delete($relativePath);
        }
    }
}
