<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Domain;
use App\Models\Page;

$domain = Domain::where('domain_name', 'villanova.community')->first();

if (!$domain) {
    echo "Domain not found.";
    exit;
}

$pages = [
    [
        'title' => 'Home',
        'slug' => 'home-page',
    ],
    [
        'title' => 'Projects',
        'slug' => 'projects',
    ],
    [
        'title' => 'Buy',
        'slug' => 'buy',
    ]
];

foreach ($pages as $pageData) {
    Page::firstOrCreate(
        [
            'domain_id' => $domain->id,
            'slug' => $pageData['slug']
        ],
        [
            'title' => $pageData['title'],
            'content' => '',
            'meta_title' => $pageData['title'] . ' | Villanova Community',
            'meta_description' => 'Explore the best of Villanova Community.',
            'meta_data' => []
        ]
    );
}

echo "Pages added successfully for villanova.community.";
