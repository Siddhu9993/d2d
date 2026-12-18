<?php

declare(strict_types=1);

namespace App\Repositories\MongoDB;

use App\Models\Enquiry;
use App\Repositories\Contracts\EnquiryRepositoryInterface;
use App\Repositories\MongoDB\Concerns\ValidatesObjectId;
use Carbon\CarbonImmutable;
use Carbon\CarbonInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use MongoDB\BSON\ObjectId;
use MongoDB\BSON\UTCDateTime;
use MongoDB\Laravel\Connection;
use MongoDB\Laravel\Eloquent\Builder;
use Throwable;

class MongoEnquiryRepository implements EnquiryRepositoryInterface
{
    use ValidatesObjectId;

    public function create(array $data): Enquiry
    {
        return Enquiry::query()->create($data);
    }

    public function findRecentByDedupHash(string $dedupHash, CarbonInterface $since): ?Enquiry
    {
        return Enquiry::query()
            ->where('dedup_hash', $dedupHash)
            ->where('created_at', '>=', $since)
            ->orderByDesc('created_at')
            ->first();
    }

    public function findById(string $id): ?Enquiry
    {
        if (! $this->isValidObjectId($id)) {
            return null;
        }

        return Enquiry::query()->find($id);
    }

    public function filterForAdmin(array $filters = []): Collection
    {
        $direction = ($filters['sort'] ?? 'newest') === 'oldest' ? 'asc' : 'desc';

        return $this->buildAdminFilterQuery($filters)
            ->orderBy('created_at', $direction)
            ->get();
    }

    public function paginateForAdmin(array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        $direction = ($filters['sort'] ?? 'newest') === 'oldest' ? 'asc' : 'desc';

        return $this->buildAdminFilterQuery($filters)
            ->orderBy('created_at', $direction)
            ->paginate($perPage);
    }

    public function recentForAdmin(int $limit = 5, array $filters = []): Collection
    {
        return $this->buildAdminFilterQuery($filters)
            ->orderByDesc('created_at')
            ->limit($limit)
            ->get();
    }

    /**
     * @param  array<string, mixed>  $filters
     * @return Builder<Enquiry>
     */
    private function buildAdminFilterQuery(array $filters): Builder
    {
        $query = Enquiry::query();

        if (isset($filters['is_archived'])) {
            $query->where('is_archived', (bool) $filters['is_archived']);
        } else {
            $query->where('is_archived', false);
        }

        if (! empty($filters['status']) && is_string($filters['status'])) {
            $query->where('status', $filters['status']);
        }

        if (! empty($filters['course_id']) && is_string($filters['course_id']) && $this->isValidObjectId($filters['course_id'])) {
            $query->where('course_id', new ObjectId($filters['course_id']));
        }

        if (! empty($filters['date_from']) && is_string($filters['date_from'])) {
            $from = $this->parseDateStart($filters['date_from']);
            if ($from !== null) {
                $query->where('created_at', '>=', $from);
            }
        }

        if (! empty($filters['date_to']) && is_string($filters['date_to'])) {
            $to = $this->parseDateEnd($filters['date_to']);
            if ($to !== null) {
                $query->where('created_at', '<=', $to);
            }
        }

        if (! empty($filters['search']) && is_string($filters['search'])) {
            $term = preg_quote(mb_substr(trim($filters['search']), 0, 100), '/');
            if ($term !== '') {
                $query->where(function ($sub) use ($term): void {
                    $sub->where('full_name', 'regex', "/{$term}/i")
                        ->orWhere('email', 'regex', "/{$term}/i")
                        ->orWhere('phone', 'regex', "/{$term}/i");
                });
            }
        }

        return $query;
    }

    private function parseDateStart(string $date): ?CarbonImmutable
    {
        try {
            return CarbonImmutable::parse($date)->startOfDay();
        } catch (Throwable) {
            return null;
        }
    }

    private function parseDateEnd(string $date): ?CarbonImmutable
    {
        try {
            return CarbonImmutable::parse($date)->endOfDay();
        } catch (Throwable) {
            return null;
        }
    }

    public function update(Enquiry $enquiry, array $data): Enquiry
    {
        $enquiry->fill($data);
        $enquiry->save();

        return $enquiry;
    }

    public function delete(Enquiry $enquiry): bool
    {
        return (bool) $enquiry->delete();
    }

    public function statusCounts(array $filters = []): array
    {
        /** @var Connection $connection */
        $connection = DB::connection('mongodb');
        $match = $this->buildAggregationDateMatch($filters);
        $match['is_archived'] = ['$ne' => true];

        $cursor = $connection->getCollection('enquiries')->aggregate([
            ['$match' => $match],
            ['$group' => ['_id' => '$status', 'total' => ['$sum' => 1]]],
        ]);

        $counts = [
            'total' => 0,
            Enquiry::STATUS_NEW => 0,
            Enquiry::STATUS_CONTACTED => 0,
            Enquiry::STATUS_INTERESTED => 0,
            Enquiry::STATUS_CONVERTED => 0,
            Enquiry::STATUS_REJECTED => 0,
        ];

        foreach ($cursor as $row) {
            $rowData = is_array($row) ? $row : (array) $row;
            $status = (string) ($rowData['_id'] ?? '');
            $total = (int) ($rowData['total'] ?? 0);
            if ($status !== '' && array_key_exists($status, $counts)) {
                $counts[$status] = $total;
            }
            $counts['total'] += $total;
        }

        return $counts;
    }

    public function courseStatistics(array $filters = []): array
    {
        /** @var Connection $connection */
        $connection = DB::connection('mongodb');
        $match = $this->buildAggregationDateMatch($filters);
        $match['is_archived'] = ['$ne' => true];

        $cursor = $connection->getCollection('enquiries')->aggregate([
            ['$match' => $match],
            ['$group' => ['_id' => '$course_title', 'total' => ['$sum' => 1]]],
            ['$sort' => ['total' => -1]],
        ]);

        $stats = [];
        foreach ($cursor as $row) {
            $rowData = is_array($row) ? $row : (array) $row;
            $stats[] = [
                'course_title' => (string) ($rowData['_id'] ?? 'Unspecified'),
                'total' => (int) ($rowData['total'] ?? 0),
            ];
        }

        return $stats;
    }

    /**
     * @param  array<string, mixed>  $filters
     * @return array<string, mixed>
     */
    private function buildAggregationDateMatch(array $filters): array
    {
        $createdAtFilter = [];

        if (! empty($filters['date_from']) && is_string($filters['date_from'])) {
            $from = $this->parseDateStart($filters['date_from']);
            if ($from !== null) {
                $createdAtFilter['$gte'] = new UTCDateTime($from->getTimestamp() * 1000);
            }
        }

        if (! empty($filters['date_to']) && is_string($filters['date_to'])) {
            $to = $this->parseDateEnd($filters['date_to']);
            if ($to !== null) {
                $createdAtFilter['$lte'] = new UTCDateTime($to->getTimestamp() * 1000);
            }
        }

        return $createdAtFilter === [] ? [] : ['created_at' => $createdAtFilter];
    }
}
