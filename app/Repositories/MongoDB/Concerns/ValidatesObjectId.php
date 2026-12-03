<?php

declare(strict_types=1);

namespace App\Repositories\MongoDB\Concerns;

trait ValidatesObjectId
{
    protected function isValidObjectId(string $id): bool
    {
        return preg_match('/^[a-f0-9]{24}$/i', $id) === 1;
    }
}
