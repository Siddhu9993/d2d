<?php

declare(strict_types=1);

namespace App\Policies;

use App\Models\AdminUser;
use Illuminate\Contracts\Auth\Authenticatable;

abstract class BaseAdminPolicy
{
    protected function isActiveAdmin(?Authenticatable $user): bool
    {
        return $user instanceof AdminUser && $user->isAdmin();
    }

    public function viewAny(?Authenticatable $user): bool
    {
        return $this->isActiveAdmin($user);
    }

    public function view(?Authenticatable $user): bool
    {
        return $this->isActiveAdmin($user);
    }

    public function create(?Authenticatable $user): bool
    {
        return $this->isActiveAdmin($user);
    }

    public function update(?Authenticatable $user): bool
    {
        return $this->isActiveAdmin($user);
    }

    public function delete(?Authenticatable $user): bool
    {
        return $this->isActiveAdmin($user);
    }
}
