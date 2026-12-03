<?php

declare(strict_types=1);

namespace App\Repositories\Contracts;

use App\Models\EnquiryNote;
use Illuminate\Support\Collection;

interface EnquiryNoteRepositoryInterface
{
    /**
     * @return Collection<int, EnquiryNote>
     */
    public function forEnquiry(string $enquiryId): Collection;

    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data): EnquiryNote;

    public function deleteForEnquiry(string $enquiryId): int;
}
