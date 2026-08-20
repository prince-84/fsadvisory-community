<?php
use App\Models\Project;
use Illuminate\Support\Str;

$projects = [
    [
        'title' => 'Emaar Vida Residences',
        'starting_price' => 1750000,
        'bedrooms' => ['1', '2', '3'],
        'attribute_tags' => ['ROI 6.5%', 'Handover Q4 2027'],
        'cover_image' => 'https://images.unsplash.com/photo-1545324418-f1d3ac597347?auto=format&fit=crop&q=80&w=1000'
    ],
    [
        'title' => 'Creek Waters',
        'starting_price' => 2200000,
        'bedrooms' => ['2', '3', '4'],
        'attribute_tags' => ['ROI 7.2%', 'Waterfront'],
        'cover_image' => 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000'
    ],
    [
        'title' => 'Savanna at Creek Beach',
        'starting_price' => 1450000,
        'bedrooms' => ['1', '2'],
        'attribute_tags' => ['ROI 6.8%', 'Beach Access'],
        'cover_image' => 'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80&w=1000'
    ],
    [
        'title' => 'Cedar',
        'starting_price' => 1290000,
        'bedrooms' => ['1', '2', '3'],
        'attribute_tags' => ['ROI 7.5%', 'Park View'],
        'cover_image' => 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=1000'
    ],
    [
        'title' => 'Rosewater',
        'starting_price' => 1800000,
        'bedrooms' => ['2', '3'],
        'attribute_tags' => ['ROI 6.2%', 'Luxury Finishes'],
        'cover_image' => 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1000'
    ],
    [
        'title' => 'Oasis Residences',
        'starting_price' => 3100000,
        'bedrooms' => ['3', '4', '5'],
        'attribute_tags' => ['ROI 5.9%', 'Exclusive Villas'],
        'cover_image' => 'https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&q=80&w=1000'
    ],
    [
        'title' => 'The Cove II',
        'starting_price' => 2400000,
        'bedrooms' => ['2', '3', '4'],
        'attribute_tags' => ['ROI 6.9%', 'Marina View'],
        'cover_image' => 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1000'
    ],
    [
        'title' => 'Lotus',
        'starting_price' => 1550000,
        'bedrooms' => ['1', '2', '3'],
        'attribute_tags' => ['ROI 7.1%', 'High Return'],
        'cover_image' => 'https://images.unsplash.com/photo-1464938532300-83f441551027?auto=format&fit=crop&q=80&w=1000'
    ]
];

$developer = \App\Models\Developer::first();
$community = \App\Models\Community::first();

if (!$developer || !$community) {
    die("Please create at least one Developer and one Community in the database first.\n");
}

foreach ($projects as $project) {
    Project::create([
        'domain_id' => 1,
        'developer_id' => $developer->id,
        'community_id' => $community->id,
        'property_type' => 'offplan',
        'title' => $project['title'],
        'slug' => Str::slug($project['title']),
        'starting_price' => $project['starting_price'],
        'bedrooms' => $project['bedrooms'],
        'attribute_tags' => $project['attribute_tags'],
        'cover_image' => $project['cover_image'],
        'status' => 'Off-Plan',
        'publish_status' => 'Published'
    ]);
}
echo "Seeded 8 projects successfully.\n";
