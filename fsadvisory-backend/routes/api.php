<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::prefix('cms')->group(function () {
    Route::apiResource('projects', \App\Http\Controllers\Api\ProjectController::class);
    Route::apiResource('properties', \App\Http\Controllers\Api\PropertyController::class);
    Route::apiResource('developers', \App\Http\Controllers\Api\DeveloperController::class);
    Route::apiResource('communities', \App\Http\Controllers\Api\CommunityController::class);
    Route::apiResource('domains', \App\Http\Controllers\Api\DomainController::class);
    Route::apiResource('site-settings', \App\Http\Controllers\Api\SiteSettingController::class);
    Route::apiResource('categories', \App\Http\Controllers\Api\CategoryController::class);
    Route::apiResource('amenities', \App\Http\Controllers\Api\AmenityController::class);
    Route::apiResource('property-types', \App\Http\Controllers\Api\PropertyTypeController::class);
    Route::apiResource('pages', \App\Http\Controllers\Api\PageController::class);
});
