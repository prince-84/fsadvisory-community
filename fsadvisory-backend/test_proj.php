<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$ids = \App\Models\Project::whereHas('community', function($query) {
    $query->where('name', 'Villanova');
})->pluck('id')->toArray();

echo json_encode($ids);
