<?php

declare(strict_types=1);

namespace App\Repositories\MongoDB;

use App\Models\MentorProfile;
use App\Repositories\Contracts\MentorProfileRepositoryInterface;

class MongoMentorProfileRepository implements MentorProfileRepositoryInterface
{
    public function getPrimary(): ?MentorProfile
    {
        return MentorProfile::query()
            ->where('key', MentorProfile::PRIMARY_KEY)
            ->first();
    }

    public function upsertPrimary(array $data): MentorProfile
    {
        $profile = $this->getPrimary() ?? new MentorProfile(['key' => MentorProfile::PRIMARY_KEY]);
        $profile->fill($data);
        $profile->key = MentorProfile::PRIMARY_KEY;
        $profile->save();

        return $profile;
    }
}
