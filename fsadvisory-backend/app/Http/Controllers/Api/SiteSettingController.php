<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class SiteSettingController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(\App\Models\SiteSetting::with('domain')->latest()->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'domain_id' => 'required|exists:domains,id|unique:site_settings,domain_id',
            'site_name' => 'nullable|string|max:255',
            'logo_url' => 'nullable|string',
            'primary_color' => 'nullable|string',
            'secondary_color' => 'nullable|string',
            'contact_email' => 'nullable|email',
            'phone_number' => 'nullable|string',
            'meta_title' => 'nullable|string',
            'meta_description' => 'nullable|string',
            'meta_keywords' => 'nullable|string',
        ]);
        $setting = \App\Models\SiteSetting::create($validated);
        return response()->json($setting, 201);
    }

    public function show(string $id)
    {
        return response()->json(\App\Models\SiteSetting::with('domain')->findOrFail($id));
    }

    public function update(Request $request, string $id)
    {
        $setting = \App\Models\SiteSetting::findOrFail($id);
        $validated = $request->validate([
            'site_name' => 'sometimes|string|max:255',
            'logo_url' => 'nullable|string',
            'primary_color' => 'nullable|string',
            'secondary_color' => 'nullable|string',
            'contact_email' => 'nullable|email',
            'phone_number' => 'nullable|string',
            'meta_title' => 'nullable|string',
            'meta_description' => 'nullable|string',
            'meta_keywords' => 'nullable|string',
        ]);
        $setting->update($validated);
        return response()->json($setting);
    }

    public function destroy(string $id)
    {
        \App\Models\SiteSetting::findOrFail($id)->delete();
        return response()->json(['message' => 'Site Setting deleted successfully']);
    }
}
