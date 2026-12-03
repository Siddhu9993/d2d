<?php

namespace Tests\Feature;

use Illuminate\Support\Facades\DB;
use MongoDB\BSON\ObjectId;
use MongoDB\Laravel\Connection;
use Tests\TestCase;

class MongoDbConnectivityTest extends TestCase
{
    public function test_default_connection_is_mongodb(): void
    {
        $this->assertSame('mongodb', DB::getDefaultConnection());

        $connection = DB::connection('mongodb');
        $this->assertInstanceOf(Connection::class, $connection);
    }

    public function test_mongodb_atlas_ping_succeeds(): void
    {
        /** @var Connection $connection */
        $connection = DB::connection('mongodb');
        $databaseName = $connection->getDatabaseName();

        $this->assertNotEmpty($databaseName);

        $cursor = $connection->getClient()->selectDatabase($databaseName)->command(['ping' => 1]);
        $result = $cursor->toArray();

        $this->assertNotEmpty($result);
        $this->assertEquals(1, $result[0]['ok'] ?? null);
    }

    public function test_mongodb_document_round_trip_with_object_id(): void
    {
        /** @var Connection $connection */
        $connection = DB::connection('mongodb');
        $collection = $connection->getCollection('_connectivity_checks');
        $objectId = new ObjectId;

        $insertResult = $collection->insertOne([
            '_id' => $objectId,
            'brand' => 'Dream2Dev',
            'phase' => 1,
        ]);

        $this->assertSame(1, $insertResult->getInsertedCount());

        $document = $collection->findOne(['_id' => $objectId]);
        $this->assertNotNull($document);
        $this->assertSame('Dream2Dev', $document['brand']);

        $deleteResult = $collection->deleteOne(['_id' => $objectId]);
        $this->assertSame(1, $deleteResult->getDeletedCount());
    }
}
