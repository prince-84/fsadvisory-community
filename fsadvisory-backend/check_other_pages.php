<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$domain = \App\Models\Domain::where('domain_name', 'villanova.community')->first();
$projectsPage = \App\Models\Page::where('domain_id', $domain->id)->where('slug', 'projects')->first();
$buyPage = \App\Models\Page::where('domain_id', $domain->id)->where('slug', 'buy')->first();

echo "Projects Page Data:\n";
echo json_encode($projectsPage->meta_data, JSON_PRETTY_PRINT) . "\n\n";

echo "Buy Page Data:\n";
echo json_encode($buyPage->meta_data, JSON_PRETTY_PRINT) . "\n\n";
