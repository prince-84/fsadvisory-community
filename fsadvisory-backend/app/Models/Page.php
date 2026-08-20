<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Page extends Model
{
    use HasFactory;

    protected $fillable = [
        'domain_id',
        'title',
        'slug',
        'content',
        'seo_title',
        'seo_description',
        'meta_data',
    ];

    protected $casts = [
        'meta_data' => 'array',
    ];

    public function domain()
    {
        return $this->belongsTo(Domain::class);
    }
}
