<?php

declare(strict_types=1);

namespace App\Policies;

use Illuminate\Contracts\Auth\Authenticatable;

class ActivityLogPolicy extends BaseAdminPolicy
{
    public function create(?Authenticatable $user): bool
    {
        return false;
    }

    public function update(?Authenticatable $user): bool
    {
        return false;
    }

    public function delete(?Authenticatable $user): bool
    {
        return false;
    }
}
