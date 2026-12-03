<?php

declare(strict_types=1);

namespace App\Models;

use App\Casts\NullableObjectId;
use App\Relations\ObjectIdHasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;
use MongoDB\Laravel\Eloquent\Model;

/**
 * @property string $_id
 * @property string $id
 * @property string $full_name
 * @property string $phone
 * @property string $email
 * @property string|null $course_id
 * @property string $course_title
 * @property string|null $course_slug
 * @property string $message
 * @property string $status
 * @property Carbon|null $follow_up_at
 * @property bool $is_archived
 * @property string|null $dedup_hash
 * @property string|null $source_ip_hash
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class Enquiry extends Model
{
    public const STATUS_NEW = 'new';

    public const STATUS_CONTACTED = 'contacted';

    public const STATUS_INTERESTED = 'interested';

    public const STATUS_CONVERTED = 'converted';

    public const STATUS_REJECTED = 'rejected';

    /**
     * @var list<string>
     */
    public const STATUSES = [
        self::STATUS_NEW,
        self::STATUS_CONTACTED,
        self::STATUS_INTERESTED,
        self::STATUS_CONVERTED,
        self::STATUS_REJECTED,
    ];

    protected $connection = 'mongodb';

    /** @var string */
    protected $collection = 'enquiries';

    /**
     * @var list<string>
     */
    protected $fillable = [
        'full_name',
        'phone',
        'email',
        'course_id',
        'course_title',
        'course_slug',
        'message',
        'status',
        'follow_up_at',
        'is_archived',
        'dedup_hash',
        'source_ip_hash',
    ];

    /**
     * @var list<string>
     */
    protected $hidden = [
        'dedup_hash',
        'source_ip_hash',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'course_id' => NullableObjectId::class,
            'follow_up_at' => 'datetime',
            'is_archived' => 'boolean',
            'created_at' => 'datetime',
            'updated_at' => 'datetime',
        ];
    }

    /**
     * @return BelongsTo<Course, $this>
     */
    public function course(): BelongsTo
    {
        return $this->belongsTo(Course::class, 'course_id');
    }

    /**
     * @return HasMany<EnquiryNote, $this>
     */
    public function notes(): HasMany
    {
        $instance = $this->newRelatedInstance(EnquiryNote::class);

        return new ObjectIdHasMany(
            $instance->newQuery(),
            $this,
            'enquiry_id',
            $this->getKeyName(),
        );
    }
}
