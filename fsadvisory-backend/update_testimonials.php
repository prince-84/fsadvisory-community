<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$pages = \App\Models\Page::where('slug', 'home')->get();

foreach ($pages as $page) {
    $meta = $page->meta_data ?? [];

    $meta['testimonials_tagline'] = 'WHAT OUR CLIENTS SAY';
    $meta['testimonials_heading'] = 'Client Testimonials';
    
    $meta['testimonials_list'] = [
        [
            'text' => 'Faraz helped me find the perfect unit in Creek Palace. Very professional, transparent and always available.',
            'name' => 'Adeel Khan',
            'location' => 'Lahore, Pakistan',
            'stars' => 5,
        ],
        [
            'text' => 'Best experience compared to other agents. He knows the market inside out.',
            'name' => 'Sarah Malik',
            'location' => 'Karachi, Pakistan',
            'stars' => 5,
        ],
        [
            'text' => 'Closed my deal in 2 days! Highly recommended for anyone looking in Creek Harbour.',
            'name' => 'Usman Tariq',
            'location' => 'Islamabad, Pakistan',
            'stars' => 5,
        ]
    ];

    $page->meta_data = $meta;
    $page->save();
}

echo "Testimonials data seeded successfully.";
