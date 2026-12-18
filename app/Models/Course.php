<?php

declare(strict_types=1);

namespace App\Models;

use App\Relations\ObjectIdHasMany;
use App\Services\CourseService;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Cache;
use MongoDB\Laravel\Eloquent\Model;

/**
 * @property string $_id
 * @property string $id
 * @property string $title
 * @property string $slug
 * @property string $category
 * @property string $description
 * @property string|null $thumbnail_url
 * @property string $difficulty
 * @property list<string> $technologies
 * @property list<string> $syllabus_summary
 * @property list<string> $learning_outcomes
 * @property list<string> $prerequisites
 * @property list<string>|null $practical_projects
 * @property string|null $duration
 * @property bool $is_featured
 * @property bool $is_published
 * @property int $sort_order
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class Course extends Model
{
    protected $connection = 'mongodb';

    /** @var string */
    protected $collection = 'courses';

    /**
     * @var list<string>
     */
    protected $fillable = [
        'title',
        'slug',
        'category',
        'description',
        'thumbnail_url',
        'difficulty',
        'technologies',
        'syllabus_summary',
        'learning_outcomes',
        'prerequisites',
        'practical_projects',
        'duration',
        'is_featured',
        'is_published',
        'sort_order',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'is_featured' => 'boolean',
            'is_published' => 'boolean',
            'sort_order' => 'integer',
            'created_at' => 'datetime',
            'updated_at' => 'datetime',
        ];
    }

    /**
     * @return HasMany<Enquiry, $this>
     */
    public function enquiries(): HasMany
    {
        $instance = $this->newRelatedInstance(Enquiry::class);

        return new ObjectIdHasMany(
            $instance->newQuery(),
            $this,
            'course_id',
            $this->getKeyName(),
        );
    }

    protected static function booted(): void
    {
        $flush = static function (): void {
            Cache::forget(CourseService::CACHE_KEY_PUBLISHED);
            Cache::forget(CourseService::CACHE_KEY_FEATURED);
        };

        static::saved($flush);
        static::deleted($flush);
    }
}
