<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$page = \App\Models\Page::where('slug', 'home-page')->orWhere('slug', 'home')->first();
if ($page) {
    $meta = $page->meta_data ?? [];
    
    $meta['location_tagline'] = 'Explore Creek Harbour';
    $meta['location_heading'] = 'Find Your Ideal Location';
    $meta['location_info_title'] = "Live, Invest & Thrive in\nDubai's Future Landmark";
    $meta['location_info_desc'] = "A master-planned waterfront community by Emaar, offering the perfect blend of luxury living and investment potential.";
    
    $meta['location_pins'] = [
        [
            'title' => 'Creek Beach',
            'price' => 'From AED 1.4M',
            'top' => '25',
            'left' => '20',
            'align' => 'left'
        ],
        [
            'title' => 'Harbour Views',
            'price' => 'From AED 1.2M',
            'top' => '30',
            'left' => '70',
            'align' => 'left'
        ],
        [
            'title' => 'Palace Residences',
            'price' => 'From AED 2.1M',
            'top' => '80',
            'left' => '45',
            'align' => 'right'
        ],
        [
            'title' => 'Address Harbour Point',
            'price' => 'From AED 2.6M',
            'top' => '65',
            'left' => '90',
            'align' => 'right'
        ]
    ];
    
    $meta['location_bullets'] = [
        ['text' => '7M+ Sqft of Parks & Open Spaces'],
        ['text' => '18-Hole Championship Golf Course Nearby'],
        ['text' => 'Minutes from Downtown Dubai'],
        ['text' => 'Direct Access to Creek Marina'],
    ];

    $page->meta_data = $meta;
    $page->save();
    echo "Updated successfully!\n";
} else {
    echo "Page not found.\n";
}
