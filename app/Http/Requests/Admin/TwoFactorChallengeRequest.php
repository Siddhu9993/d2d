<?php

declare(strict_types=1);

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Validator;

class TwoFactorChallengeRequest extends FormRequest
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
            'code' => ['nullable', 'string', 'max:12'],
            'recovery_code' => ['nullable', 'string', 'max:32'],
        ];
    }

    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator): void {
            $code = trim((string) $this->input('code', ''));
            $recoveryCode = trim((string) $this->input('recovery_code', ''));

            if ($code === '' && $recoveryCode === '') {
                $validator->errors()->add(
                    'code',
                    'Please enter either your 6-digit authenticator code or a recovery code.',
                );
            }
        });
    }
}
