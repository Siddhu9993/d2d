<?php

declare(strict_types=1);

namespace App\Repositories\MongoDB;

use App\Models\SiteSetting;
use App\Repositories\Contracts\SiteSettingRepositoryInterface;

class MongoSiteSettingRepository implements SiteSettingRepositoryInterface
{
    public function getDefault(): ?SiteSetting
    {
        return SiteSetting::query()
            ->where('key', SiteSetting::DEFAULT_KEY)
            ->first();
    }

    public function upsertDefault(array $data): SiteSetting
    {
        $settings = $this->getDefault() ?? new SiteSetting(['key' => SiteSetting::DEFAULT_KEY]);
        $settings->fill($data);
        $settings->key = SiteSetting::DEFAULT_KEY;
        $settings->save();

        return $settings;
    }
}
