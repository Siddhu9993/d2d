<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Support\Carbon;
use MongoDB\Laravel\Eloquent\Model;

/**
 * @property string $_id
 * @property string $id
 * @property string $name
 * @property string|null $role_or_company
 * @property string|null $course_title
 * @property string|null $course_slug
 * @property string $feedback
 * @property string|null $avatar_url
 * @property bool $is_published
 * @property bool $is_featured
 * @property int $sort_order
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class Testimonial extends Model
{
    protected $connection = 'mongodb';

    /** @var string */
    protected $collection = 'testimonials';

    /**
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'role_or_company',
        'course_title',
        'course_slug',
        'feedback',
        'avatar_url',
        'is_published',
        'is_featured',
        'sort_order',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'is_published' => 'boolean',
            'is_featured' => 'boolean',
            'sort_order' => 'integer',
            'created_at' => 'datetime',
            'updated_at' => 'datetime',
        ];
    }
}
