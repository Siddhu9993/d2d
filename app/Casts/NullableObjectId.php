<?php

declare(strict_types=1);

namespace App\Casts;

use Illuminate\Contracts\Database\Eloquent\CastsAttributes;
use Illuminate\Database\Eloquent\Model;
use InvalidArgumentException;
use MongoDB\BSON\ObjectId;

/**
 * @implements CastsAttributes<string|null, ObjectId|string|null>
 */
class NullableObjectId implements CastsAttributes
{
    /**
     * @param  array<string, mixed>  $attributes
     */
    public function get(Model $model, string $key, mixed $value, array $attributes): ?string
    {
        if ($value === null || $value === '') {
            return null;
        }

        if ($value instanceof ObjectId) {
            return (string) $value;
        }

        return is_scalar($value) ? (string) $value : null;
    }

    /**
     * @param  array<string, mixed>  $attributes
     */
    public function set(Model $model, string $key, mixed $value, array $attributes): ?ObjectId
    {
        if ($value === null || $value === '') {
            return null;
        }

        if ($value instanceof ObjectId) {
            return $value;
        }

        if (preg_match('/^[a-f0-9]{24}$/i', $value) === 1) {
            return new ObjectId($value);
        }

        throw new InvalidArgumentException("Invalid BSON ObjectId provided for [{$key}].");
    }
}
