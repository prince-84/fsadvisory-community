<?php
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, "http://localhost:8002/api/cms/pages?domain_name=villanova.community");
curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
$result = curl_exec($ch);
curl_close($ch);
echo json_encode(json_decode($result), JSON_PRETTY_PRINT);
