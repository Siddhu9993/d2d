<?php

declare(strict_types=1);

namespace App\Repositories\Contracts;

use App\Models\AdminUser;
use Carbon\CarbonInterface;

interface AdminUserRepositoryInterface
{
    public function findById(string $id): ?AdminUser;

    public function findByEmail(string $email): ?AdminUser;

    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data): AdminUser;

    /**
     * @param  array<string, mixed>  $data
     */
    public function update(AdminUser $user, array $data): AdminUser;

    public function saveTwoFactorState(
        AdminUser $user,
        ?string $secret,
        ?string $recoveryCodes,
        ?CarbonInterface $confirmedAt,
    ): AdminUser;
}
