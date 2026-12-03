<?php

declare(strict_types=1);

namespace App\Repositories\Contracts;

use App\Models\SiteSetting;

interface SiteSettingRepositoryInterface
{
    public function getDefault(): ?SiteSetting;

    /**
     * @param  array<string, mixed>  $data
     */
    public function upsertDefault(array $data): SiteSetting;
}
