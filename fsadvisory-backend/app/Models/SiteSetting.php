<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SiteSetting extends Model
{
    protected $fillable = [
        'domain_id', 'site_name', 'logo_url', 'primary_color', 'secondary_color', 
        'contact_email', 'phone_number', 'meta_title', 'meta_description', 'meta_keywords'
    ];
    public function domain() { return $this->belongsTo(Domain::class); }
}
