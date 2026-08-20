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

$page = Page::where('domain_id', $domain->id)->where('slug', 'home-page')->first();

if (!$page) {
    echo "Home page not found.";
    exit;
}

$meta = [
    // Hero
    'hero_title' => 'Welcome to Villanova',
    'hero_subtitle' => 'Experience Family Living in Dubai',
    'hero_btn_text' => 'Explore Projects',
    'hero_btn_url' => '/projects',
    'hero_tagline' => 'YOUR DREAM HOME',
    
    // Featured
    'featured_tagline' => 'HANDPICKED FOR YOU',
    'featured_heading' => 'Featured Properties',
    'featured_count' => '3',
    
    // Offplan
    'offplan_tagline' => 'INVESTMENT OPPORTUNITIES',
    'offplan_heading' => 'Latest Off-Plan Projects',
    'offplan_count' => '3',
    
    // Stats
    'stats_tagline' => 'WHY VILLANOVA?',
    'stats_heading' => 'Community Highlights',
    'stats_stat1_value' => '10+',
    'stats_stat1_label' => 'Parks & Gardens',
    'stats_stat2_value' => '5',
    'stats_stat2_label' => 'Swimming Pools',
    'stats_stat3_value' => '24/7',
    'stats_stat3_label' => 'Security',
    'stats_stat4_value' => '2M+',
    'stats_stat4_label' => 'Sq. Ft. Area',
    
    // Location
    'location_tagline' => 'PRIME LOCATION',
    'location_heading' => 'Connected to the City',
    'location_info_title' => 'Villanova at Dubailand',
    'location_info_desc' => 'Strategically located along Emirates Road, providing easy access to major highways, airports, and landmarks.',
    'location_bullets' => [
        ['text' => '25 mins to Downtown Dubai'],
        ['text' => '20 mins to DXB Airport'],
        ['text' => '15 mins to Expo 2020 Site'],
        ['text' => 'Direct access to Emirates Road']
    ],
    
    // Agent
    'agent_tagline' => 'YOUR COMMUNITY EXPERT',
    'agent_name' => 'John Doe',
    'agent_role' => 'Villanova Specialist',
    'agent_description' => 'I have been helping families find their perfect home in Villanova for over 5 years. With deep knowledge of every sub-community, I ensure you get the best deal possible.',
    'agent_btn_text' => 'Contact on WhatsApp',
    'agent_btn_url' => 'https://wa.me/1234567890',
    'agent_stat1_value' => '50+',
    'agent_stat1_label' => 'Villas Sold',
    'agent_stat2_value' => '5',
    'agent_stat2_label' => 'Years Exp.',
    
    // Testimonials
    'testimonials_tagline' => 'WHAT FAMILIES SAY',
    'testimonials_heading' => 'Community Testimonials',
    'testimonials_list' => [
        [
            'text' => 'Moving to Villanova was the best decision for our family. The kids love the parks!',
            'name' => 'Sarah & Mike',
            'location' => 'Amaranta Resident',
            'stars' => 5,
        ],
        [
            'text' => 'John made the buying process so easy. He really knows the ins and outs of Villanova.',
            'name' => 'Ahmed T.',
            'location' => 'La Rosa Investor',
            'stars' => 5,
        ]
    ],
];

$page->meta_data = $meta;
$page->save();

echo "Dummy data seeded successfully for Villanova Home Page.";
