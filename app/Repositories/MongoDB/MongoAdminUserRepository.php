<?php

declare(strict_types=1);

namespace App\Repositories\MongoDB;

use App\Models\AdminUser;
use App\Repositories\Contracts\AdminUserRepositoryInterface;
use App\Repositories\MongoDB\Concerns\ValidatesObjectId;
use Carbon\CarbonInterface;

class MongoAdminUserRepository implements AdminUserRepositoryInterface
{
    use ValidatesObjectId;

    public function findById(string $id): ?AdminUser
    {
        if (! $this->isValidObjectId($id)) {
            return null;
        }

        return AdminUser::query()->find($id);
    }

    public function findByEmail(string $email): ?AdminUser
    {
        return AdminUser::query()
            ->where('email', strtolower(trim($email)))
            ->first();
    }

    public function create(array $data): AdminUser
    {
        if (isset($data['email']) && is_string($data['email'])) {
            $data['email'] = strtolower(trim($data['email']));
        }

        return AdminUser::query()->create($data);
    }

    public function update(AdminUser $user, array $data): AdminUser
    {
        $user->fill($data);
        $user->save();

        return $user;
    }

    public function saveTwoFactorState(
        AdminUser $user,
        ?string $secret,
        ?string $recoveryCodes,
        ?CarbonInterface $confirmedAt,
    ): AdminUser {
        $user->two_factor_secret = $secret;
        $user->two_factor_recovery_codes = $recoveryCodes;
        $user->two_factor_confirmed_at = $confirmedAt;
        $user->save();

        return $user;
    }
}
