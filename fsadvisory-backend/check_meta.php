<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$home = \App\Models\Page::find(4);
echo json_encode($home->meta_data, JSON_PRETTY_PRINT);
