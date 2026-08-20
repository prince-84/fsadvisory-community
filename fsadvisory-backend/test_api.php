<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$q = \App\Models\Page::with('domain')->whereHas('domain', function($query) {
    $query->where('domain_name', 'villanova.community');
})->latest()->get();

echo count($q);
