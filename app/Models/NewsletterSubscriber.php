<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class NewsletterSubscriber extends Model
{
    use HasFactory;

    protected $fillable = [
        'email',
        'token',
        'is_verified',
        'unsubscribed_at',
    ];

    protected function casts(): array
    {
        return [
            'is_verified' => 'boolean',
            'unsubscribed_at' => 'datetime',
        ];
    }
}
