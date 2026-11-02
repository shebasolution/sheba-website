<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Page extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'slug',
        'subtitle',
        'content',
        'layout',
        'is_published',
        'is_system',
        'meta_title',
        'meta_description',
        'sort_order',
    ];

    protected $casts = [
        'is_published' => 'boolean',
        'is_system' => 'boolean',
        'sort_order' => 'integer',
    ];
}
