<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Domain;
use App\Models\Community;
use App\Models\Project;
use Illuminate\Support\Str;

// 1. Add Domain
$domain = Domain::firstOrCreate(
    ['domain_name' => 'villanova.community'],
    ['is_active' => true]
);

// 2. Add Community
$community = Community::firstOrCreate(
    ['slug' => Str::slug('Villanova')],
    ['name' => 'Villanova']
);

// 3. Add Dummy Developer if not exists
$developer = \App\Models\Developer::firstOrCreate(
    ['slug' => 'dubai-properties'],
    ['name' => 'Dubai Properties']
);

// 4. Add Projects/Listings
$projects = [
    [
        'title' => 'La Rosa I',
        'property_type' => 'offplan', // Project
        'market' => 'Primary',
        'status' => 'Under Construction',
        'price_per_sqft' => '1200',
        'completion_year' => '2024',
        'starting_price' => '1300000',
        'bedroom_type' => '3 Br',
        'headline' => 'Luxury Townhouses in Villanova',
    ],
    [
        'title' => 'La Quinta',
        'property_type' => 'secondary', // Listing
        'market' => 'Secondary',
        'status' => 'Ready to Move',
        'price_per_sqft' => '1100',
        'completion_year' => '2021',
        'starting_price' => '2500000',
        'bedroom_type' => '4 Br',
        'headline' => 'Spacious Independent Villas',
    ],
    [
        'title' => 'Amaranta',
        'property_type' => 'offplan', // Project
        'market' => 'Primary',
        'status' => 'Ready to Move',
        'price_per_sqft' => '1150',
        'completion_year' => '2020',
        'starting_price' => '1450000',
        'bedroom_type' => '3 Br, 4 Br',
        'headline' => 'Elegant Townhouses in Amaranta',
    ],
];

foreach ($projects as $projData) {
    Project::firstOrCreate(
        ['slug' => Str::slug($projData['title'])],
        array_merge($projData, [
            'domain_id' => $domain->id,
            'community_id' => $community->id,
            'developer_id' => $developer->id,
        ])
    );
}

echo "Villanova domain, community, and projects added successfully.";
