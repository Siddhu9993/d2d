<?php

declare(strict_types=1);

namespace App\Repositories\Contracts;

use App\Models\MentorProfile;

interface MentorProfileRepositoryInterface
{
    public function getPrimary(): ?MentorProfile;

    /**
     * @param  array<string, mixed>  $data
     */
    public function upsertPrimary(array $data): MentorProfile;
}
