<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Repositories\MongoDB\MongoIndexManager;
use Illuminate\Console\Command;

class EnsureMongoIndexes extends Command
{
    protected $signature = 'mongodb:indexes';

    protected $description = 'Create or verify MongoDB indexes across all Dream2Dev collections';

    public function handle(MongoIndexManager $indexManager): int
    {
        $results = $indexManager->ensureAll();

        foreach ($results as $collection => $indexNames) {
            $this->info(sprintf('%s: %s', $collection, implode(', ', $indexNames)));
        }

        return self::SUCCESS;
    }
}
