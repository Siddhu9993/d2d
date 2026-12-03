<?php

declare(strict_types=1);

namespace App\Models;

use App\Casts\NullableObjectId;
use Illuminate\Support\Carbon;
use MongoDB\Laravel\Eloquent\Model;

/**
 * @property string $_id
 * @property string $id
 * @property string|null $admin_user_id
 * @property string|null $admin_email
 * @property string $action
 * @property string|null $subject_type
 * @property string|null $subject_id
 * @property string $description
 * @property array<string, mixed> $metadata
 * @property string|null $ip_address
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class ActivityLog extends Model
{
    protected $connection = 'mongodb';

    /** @var string */
    protected $collection = 'activity_logs';

    /**
     * @var list<string>
     */
    protected $fillable = [
        'admin_user_id',
        'admin_email',
        'action',
        'subject_type',
        'subject_id',
        'description',
        'metadata',
        'ip_address',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'admin_user_id' => NullableObjectId::class,
            'created_at' => 'datetime',
            'updated_at' => 'datetime',
        ];
    }
}
