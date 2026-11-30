<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Lead extends Model
{
    use HasFactory;

    protected $fillable = [
        'type',
        'source',
        'name',
        'email',
        'phone',
        'company',
        'service_interested',
        'budget_range',
        'timeline',
        'message',
        'metadata',
        'status',
        'follow_up_status',
        'assigned_to',
        'chat_session_id',
        'ip_address',
        'consent_given',
        'consent_given_at',
    ];

    protected function casts(): array
    {
        return [
            'metadata' => 'array',
            'consent_given' => 'boolean',
            'consent_given_at' => 'datetime',
        ];
    }

    public function assignedUser(): BelongsTo
    {
        return $this->belongsTo(User::class, 'assigned_to');
    }

    public function chatSession(): BelongsTo
    {
        return $this->belongsTo(ChatSession::class, 'chat_session_id');
    }

    public function notes(): HasMany
    {
        return $this->hasMany(LeadNote::class)->latest();
    }

    public function quoteRequest(): HasOne
    {
        return $this->hasOne(QuoteRequest::class);
    }
}
