<?php 
require 'vendor/autoload.php'; 
$app = require_once 'bootstrap/app.php'; 
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class); 
$kernel->bootstrap(); 
$p = \App\Models\Project::where('title', 'like', '%Savanna%')->first(); 
if($p) { 
    $p->bedrooms = [['type'=>'Apartments','size'=>'1, 2 Beds','price'=>'','area'=>''],['type'=>'Penthouses','size'=>'','price'=>'','area'=>'']]; 
    $p->save(); 
    echo 'Fixed'; 
}
