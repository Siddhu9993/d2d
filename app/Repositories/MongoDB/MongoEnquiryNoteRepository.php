<?php

declare(strict_types=1);

namespace App\Repositories\MongoDB;

use App\Models\EnquiryNote;
use App\Repositories\Contracts\EnquiryNoteRepositoryInterface;
use App\Repositories\MongoDB\Concerns\ValidatesObjectId;
use Illuminate\Support\Collection;
use MongoDB\BSON\ObjectId;

class MongoEnquiryNoteRepository implements EnquiryNoteRepositoryInterface
{
    use ValidatesObjectId;

    public function forEnquiry(string $enquiryId): Collection
    {
        if (! $this->isValidObjectId($enquiryId)) {
            return collect();
        }

        return EnquiryNote::query()
            ->where('enquiry_id', new ObjectId($enquiryId))
            ->orderByDesc('created_at')
            ->get();
    }

    public function create(array $data): EnquiryNote
    {
        return EnquiryNote::query()->create($data);
    }

    public function deleteForEnquiry(string $enquiryId): int
    {
        if (! $this->isValidObjectId($enquiryId)) {
            return 0;
        }

        return (int) EnquiryNote::query()
            ->where('enquiry_id', new ObjectId($enquiryId))
            ->delete();
    }
}
