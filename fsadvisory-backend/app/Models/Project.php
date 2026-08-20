<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $fillable = [
        'domain_id', 'developer_id', 'community_id', 'parent_project_id', 'property_type', 'title', 'slug', 
        'description', 'location', 'status', 'starting_price', 'handover_date',
        'headline', 'project_logo', 'market', 'bedrooms', 'price_per_sqft', 
        'completion_year', 'completion_quarter', 'attribute_tags', 'usps', 'payment_plan',
        'attributes_short_content', 'overview_image_short_content', 'latitude', 'longitude',
        'cover_image', 'interior_gallery', 'exterior_gallery',
        'meta_title', 'meta_description', 'keywords', 'heading_1', 'nearby_places',
        'publish_status'
    ];

    protected function casts(): array
    {
        return [
            'bedrooms' => 'array',
            'attribute_tags' => 'array',
            'usps' => 'array',
            'payment_plan' => 'array',
            'interior_gallery' => 'array',
            'exterior_gallery' => 'array',
            'nearby_places' => 'array',
            'price_per_sqft' => 'decimal:2',
            'starting_price' => 'decimal:2',
        ];
    }

    public function developer() { return $this->belongsTo(Developer::class); }
    public function community() { return $this->belongsTo(Community::class); }
    public function amenities() { return $this->belongsToMany(Amenity::class); }
}
