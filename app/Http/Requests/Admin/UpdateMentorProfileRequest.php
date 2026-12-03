<?php

declare(strict_types=1);

namespace App\Http\Requests\Admin;

use App\Models\AdminUser;
use App\Support\SafeUrl;
use Illuminate\Foundation\Http\FormRequest;

class UpdateMentorProfileRequest extends FormRequest
{
    public function authorize(): bool
    {
        $admin = $this->user('admin');

        return $admin instanceof AdminUser && $admin->isAdmin();
    }

    /**
     * @return array<string, list<mixed>>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'min:2', 'max:120'],
            'designation' => ['required', 'string', 'min:2', 'max:160'],
            'biography' => ['required', 'string', 'min:20', 'max:4000'],
            'profile_image_url' => ['nullable', 'string', 'max:500'],
            'profile_image_file' => SafeUrl::imageUploadRules(false),
            'expertise' => ['required', 'array', 'min:1', 'max:25'],
            'expertise.*' => ['required', 'string', 'max:100'],
            'achievements' => ['nullable', 'array', 'max:25'],
            'achievements.*' => ['required', 'string', 'max:240'],
            'social_links' => ['nullable', 'array'],
            'social_links.youtube' => ['nullable', 'url:http,https', 'max:500'],
            'social_links.instagram' => ['nullable', 'url:http,https', 'max:500'],
            'social_links.linkedin' => ['nullable', 'url:http,https', 'max:500'],
            'social_links.github' => ['nullable', 'url:http,https', 'max:500'],
            'social_links.website' => ['nullable', 'url:http,https', 'max:500'],
        ];
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'expertise' => $this->filterList($this->input('expertise', [])),
            'achievements' => $this->filterList($this->input('achievements', [])),
        ]);
    }

    /**
     * @return list<string>
     */
    private function filterList(mixed $items): array
    {
        if (! is_array($items)) {
            return [];
        }

        return array_values(array_filter(
            array_map(static fn (mixed $item): string => is_string($item) ? trim($item) : '', $items),
            static fn (string $item): bool => $item !== '',
        ));
    }
}
