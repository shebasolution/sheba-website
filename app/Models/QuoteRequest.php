<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class QuoteRequest extends Model
{
    use HasFactory;

    protected $fillable = [
        'lead_id',
        'project_type',
        'selected_features',
        'platform',
        'estimated_min_usd',
        'estimated_max_usd',
        'estimated_min_etb',
        'estimated_max_etb',
        'timeline_weeks',
    ];

    protected function casts(): array
    {
        return [
            'selected_features' => 'array',
            'platform' => 'array',
            'estimated_min_usd' => 'integer',
            'estimated_max_usd' => 'integer',
            'estimated_min_etb' => 'integer',
            'estimated_max_etb' => 'integer',
            'timeline_weeks' => 'integer',
        ];
    }

    public function lead(): BelongsTo
    {
        return $this->belongsTo(Lead::class);
    }
}
