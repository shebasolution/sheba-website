<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AiKnowledgeSource extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'category',
        'content',
        'source_type',
        'keywords',
        'is_approved',
        'is_active',
        'priority',
        'updated_by',
    ];

    protected function casts(): array
    {
        return [
            'keywords' => 'array',
            'is_approved' => 'boolean',
            'is_active' => 'boolean',
            'priority' => 'integer',
        ];
    }

    public function scopeApproved($query)
    {
        return $query->where('is_approved', true)
            ->where('is_active', true)
            ->orderByDesc('priority');
    }

    public function updater(): BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by');
    }
}

