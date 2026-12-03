<?php

declare(strict_types=1);

namespace App\Http\Requests\Admin;

use App\Models\AdminUser;
use App\Support\YoutubeUrl;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Validator;

class SaveVideoRequest extends FormRequest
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
            'title' => ['required', 'string', 'min:3', 'max:180'],
            'description' => ['required', 'string', 'min:10', 'max:2000'],
            'youtube_url' => ['required', 'string', 'max:500'],
            'category' => ['required', 'string', 'max:100'],
            'thumbnail_url' => ['nullable', 'string', 'max:500'],
            'is_featured' => ['sometimes', 'boolean'],
            'is_visible' => ['sometimes', 'boolean'],
            'sort_order' => ['required', 'integer', 'min:0', 'max:9999'],
        ];
    }

    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator): void {
            $url = (string) $this->input('youtube_url', '');
            if ($url !== '' && ! YoutubeUrl::isValid($url)) {
                $validator->errors()->add(
                    'youtube_url',
                    'Please enter a valid YouTube watch, share, or embed URL (e.g. https://www.youtube.com/watch?v=...).',
                );
            }
        });
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'youtube_url' => is_string($this->input('youtube_url')) ? trim($this->input('youtube_url')) : '',
            'is_featured' => $this->boolean('is_featured'),
            'is_visible' => $this->boolean('is_visible'),
        ]);
    }
}
