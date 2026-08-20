<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\Schema;

Schema::table('pages', function($table) {
    // We check if index exists, but Laravel doesn't have a direct dropUniqueIfExists.
    // Instead of raw queries, we can just do raw drop and ignore errors.
});

// Since raw is easier:
DB::statement('ALTER TABLE pages DROP INDEX pages_slug_unique;');
DB::statement('ALTER TABLE pages ADD UNIQUE pages_domain_id_slug_unique (domain_id, slug);');

echo "Unique constraint fixed.\n";
