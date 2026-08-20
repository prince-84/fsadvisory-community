<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$pages = \App\Models\Page::where('slug', 'home')->get();

foreach ($pages as $page) {
    $meta = $page->meta_data ?? [];

    $meta['agent_tagline'] = 'YOUR ADVISOR';
    $meta['agent_name'] = "Hi, I'm Faraz Shafi";
    $meta['agent_role'] = 'Dubai Creek Harbour Specialist';
    $meta['agent_description'] = "I specialize ONLY in Dubai Creek Harbour.\nInstead of selling properties, I help investors choose the right unit, in the right tower, at the right time.\nMy goal is simple: Transparent advice, best opportunities and long-term value for my clients.";
    $meta['agent_btn_text'] = 'Talk to Me on WhatsApp';
    $meta['agent_btn_url'] = 'https://wa.me/971501234567';

    $meta['agent_stat1_value'] = '100+';
    $meta['agent_stat1_label'] = 'Happy Investors';

    $meta['agent_stat2_value'] = 'AED 150M+';
    $meta['agent_stat2_label'] = 'Value of Properties Sold';

    $meta['agent_stat3_value'] = '5+ Years';
    $meta['agent_stat3_label'] = 'Market Experience';

    $meta['agent_stat4_value'] = '100%';
    $meta['agent_stat4_label'] = 'Client Satisfaction';

    $page->meta_data = $meta;
    $page->save();
}

echo "Agent data seeded successfully.";
