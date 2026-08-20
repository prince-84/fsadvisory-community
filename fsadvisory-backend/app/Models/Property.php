<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Property extends Model
{
    protected $fillable = ['domain_id', 'category_id', 'community_id', 'project_id', 'title', 'slug', 'description', 'type', 'price', 'bedrooms', 'bathrooms', 'area_sqft', 'location', 'status'];
    
    public function category() { return $this->belongsTo(Category::class); }
    public function community() { return $this->belongsTo(Community::class); }
    public function project() { return $this->belongsTo(Project::class); }
}
