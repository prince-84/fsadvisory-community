<?php
$data = file_get_contents("http://localhost:8002/api/cms/pages?domain_name=villanova.community");
$json = json_decode($data, true);
$homePage = null;
foreach($json as $p) {
    if ($p['slug'] === 'home-page') {
        $homePage = $p;
        break;
    }
}
$fp = $homePage['meta_data']['featured_projects'] ?? null;
echo "Type: " . gettype($fp) . "\n";
echo "Value: " . json_encode($fp) . "\n";
