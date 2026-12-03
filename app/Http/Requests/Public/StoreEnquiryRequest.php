<?php

declare(strict_types=1);

namespace App\Http\Requests\Public;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Validator;

class StoreEnquiryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, list<string>>
     */
    public function rules(): array
    {
        return [
            'full_name' => ['required', 'string', 'min:2', 'max:120'],
            'phone' => ['required', 'string', 'regex:/^\+?[0-9\s\-()]{10,20}$/'],
            'email' => ['required', 'string', 'email:rfc', 'max:150'],
            'course_slug' => ['required', 'string', 'max:120'],
            'message' => ['required', 'string', 'min:10', 'max:2000'],
            'website_url' => ['nullable', 'string', 'max:0'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'full_name.required' => 'Please enter your full name.',
            'full_name.min' => 'Please enter at least 2 characters for your name.',
            'phone.required' => 'Please enter your phone number.',
            'phone.regex' => 'Enter a valid 10 to 15 digit phone number.',
            'email.required' => 'Please enter your email address.',
            'email.email' => 'Enter a valid email address.',
            'course_slug.required' => 'Please select a published Dream2Dev course.',
            'message.required' => 'Please share a short message about your learning goals.',
            'message.min' => 'Please share at least 10 characters in your message.',
            'website_url.max' => 'Spam protection check failed.',
        ];
    }

    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator): void {
            $phone = (string) $this->input('phone', '');
            $digits = preg_replace('/\D/', '', $phone) ?? '';

            if (strlen($digits) < 10 || strlen($digits) > 15) {
                $validator->errors()->add('phone', 'Enter a valid 10 to 15 digit phone number.');
            }
        });
    }
}
