<?php

declare(strict_types=1);

namespace App\Http\Requests\Admin;

use App\Models\AdminUser;
use App\Support\SafeUrl;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class SaveCourseRequest extends FormRequest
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
            'title' => ['required', 'string', 'min:3', 'max:160'],
            'slug' => ['nullable', 'string', 'max:180', 'regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/'],
            'category' => ['required', 'string', 'max:100'],
            'description' => ['required', 'string', 'min:20', 'max:3000'],
            'difficulty' => ['required', 'string', Rule::in(['Beginner', 'Intermediate', 'Advanced'])],
            'technologies' => ['required', 'array', 'min:1', 'max:20'],
            'technologies.*' => ['required', 'string', 'max:60'],
            'syllabus_summary' => ['required', 'array', 'min:1', 'max:25'],
            'syllabus_summary.*' => ['required', 'string', 'max:200'],
            'learning_outcomes' => ['nullable', 'array', 'max:25'],
            'learning_outcomes.*' => ['required', 'string', 'max:240'],
            'prerequisites' => ['nullable', 'array', 'max:25'],
            'prerequisites.*' => ['required', 'string', 'max:240'],
            'practical_projects' => ['nullable', 'array', 'max:25'],
            'practical_projects.*' => ['required', 'string', 'max:240'],
            'duration' => ['nullable', 'string', 'max:80'],
            'thumbnail_url' => ['nullable', 'string', 'max:500'],
            'thumbnail_file' => SafeUrl::imageUploadRules(false),
            'is_featured' => ['sometimes', 'boolean'],
            'is_published' => ['sometimes', 'boolean'],
            'sort_order' => ['required', 'integer', 'min:0', 'max:9999'],
        ];
    }

    protected function prepareForValidation(): void
    {
        $slug = $this->input('slug');
        $title = $this->input('title');

        $normalizedSlug = is_string($slug) && trim($slug) !== ''
            ? Str::slug($slug)
            : (is_string($title) && trim($title) !== '' ? Str::slug($title) : '');

        $this->merge([
            'slug' => $normalizedSlug !== '' ? $normalizedSlug : null,
            'is_featured' => $this->boolean('is_featured'),
            'is_published' => $this->boolean('is_published'),
            'learning_outcomes' => $this->filterStringList($this->input('learning_outcomes', [])),
            'prerequisites' => $this->filterStringList($this->input('prerequisites', [])),
            'practical_projects' => $this->filterStringList($this->input('practical_projects', [])),
            'technologies' => $this->filterStringList($this->input('technologies', [])),
            'syllabus_summary' => $this->filterStringList($this->input('syllabus_summary', [])),
        ]);
    }

    /**
     * @return list<string>
     */
    private function filterStringList(mixed $items): array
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
