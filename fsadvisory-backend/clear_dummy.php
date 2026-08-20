<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$page = \App\Models\Page::find(4);
$meta = $page->meta_data;

// Fields to clear if they match dummy data
$keys = ['stats_tagline', 'stats_heading', 'stats_stat1_value', 'stats_stat1_label', 'stats_stat2_value', 'stats_stat2_label', 'stats_stat3_value', 'stats_stat3_label', 'stats_stat4_value', 'stats_stat4_label', 'location_tagline', 'location_heading', 'location_info_title', 'location_info_desc', 'location_bullets', 'agent_tagline', 'agent_name', 'agent_role', 'agent_description', 'agent_btn_text', 'agent_btn_url', 'agent_stat1_value', 'agent_stat1_label', 'agent_stat2_value', 'agent_stat2_label', 'testimonials_tagline', 'testimonials_heading', 'testimonials_list'];

foreach($keys as $k) {
    unset($meta[$k]);
}

$page->meta_data = $meta;
$page->save();

echo "Cleared dummy data for page 4\n";
