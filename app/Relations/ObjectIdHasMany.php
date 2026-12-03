<?php

declare(strict_types=1);

namespace App\Relations;

use Illuminate\Database\Eloquent\Model;
use MongoDB\BSON\ObjectId;
use MongoDB\Laravel\Relations\HasMany;
use Override;

/**
 * HasMany relation for MongoDB collections whose foreign keys are stored as BSON ObjectIds.
 *
 * @template TRelatedModel of Model
 * @template TDeclaringModel of Model
 *
 * @extends HasMany<TRelatedModel, TDeclaringModel>
 */
class ObjectIdHasMany extends HasMany
{
    #[Override]
    public function addConstraints(): void
    {
        if (static::$constraints) {
            $parentKey = $this->getParentKey();
            $objectId = $this->toObjectId($parentKey);

            $query = $this->getRelationQuery();
            $query->where($this->foreignKey, '=', $objectId ?? $parentKey);
            $query->whereNotNull($this->foreignKey);
        }
    }

    /**
     * @param  array<int, TDeclaringModel>  $models
     */
    #[Override]
    public function addEagerConstraints(array $models): void
    {
        $whereIn = $this->whereInMethod($this->parent, $this->localKey);
        $keys = array_map(
            fn (mixed $key): mixed => $this->toObjectId($key) ?? $key,
            $this->getKeys($models, $this->localKey),
        );

        $this->whereInEager(
            $whereIn,
            $this->foreignKey,
            $keys,
            $this->getRelationQuery(),
        );
    }

    private function toObjectId(mixed $value): ?ObjectId
    {
        if ($value instanceof ObjectId) {
            return $value;
        }

        if (is_string($value) && preg_match('/^[a-f0-9]{24}$/i', $value) === 1) {
            return new ObjectId($value);
        }

        return null;
    }
}
