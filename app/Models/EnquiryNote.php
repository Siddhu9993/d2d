<?php

declare(strict_types=1);

namespace App\Models;

use App\Casts\NullableObjectId;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;
use MongoDB\Laravel\Eloquent\Model;

/**
 * Internal administrator notes on student enquiries. Never exposed on public routes.
 *
 * @property string $_id
 * @property string $id
 * @property string|null $enquiry_id
 * @property string|null $admin_user_id
 * @property string $admin_name
 * @property string $note
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class EnquiryNote extends Model
{
    protected $connection = 'mongodb';

    /** @var string */
    protected $collection = 'enquiry_notes';

    /**
     * @var list<string>
     */
    protected $fillable = [
        'enquiry_id',
        'admin_user_id',
        'admin_name',
        'note',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'enquiry_id' => NullableObjectId::class,
            'admin_user_id' => NullableObjectId::class,
            'created_at' => 'datetime',
            'updated_at' => 'datetime',
        ];
    }

    /**
     * @return BelongsTo<Enquiry, $this>
     */
    public function enquiry(): BelongsTo
    {
        return $this->belongsTo(Enquiry::class, 'enquiry_id');
    }
}
