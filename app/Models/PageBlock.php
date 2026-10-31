<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PageBlock extends Model
{
    use HasFactory;

    protected $fillable = [
        'page_key',
        'section_key',
        'content',
    ];

    protected function casts(): array
    {
        return [
            'content' => 'array',
        ];
    }

    public static function getSection(string $pageKey, string $sectionKey, array $default = []): array
    {
        $block = static::where('page_key', $pageKey)->where('section_key', $sectionKey)->first();

        return $block ? ($block->content ?? $default) : $default;
    }
}
