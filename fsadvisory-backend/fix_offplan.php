<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$domain = \App\Models\Domain::where('domain_name', 'villanova.community')->first();
$home = \App\Models\Page::where('domain_id', $domain->id)->where('slug', 'home-page')->first();

if ($home) {
    $meta = $home->meta_data;
    if (!isset($meta['offplan_projects']) || empty($meta['offplan_projects'])) {
        $meta['offplan_projects'] = [53, 55];
        $home->meta_data = $meta;
        $home->save();
        echo "Updated offplan_projects in DB\n";
    } else {
        echo "Already has offplan_projects\n";
    }
}
