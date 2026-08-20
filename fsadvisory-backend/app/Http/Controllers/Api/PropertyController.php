<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class PropertyController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(\App\Models\Property::with(['category', 'community', 'project'])->latest()->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'domain_id' => 'required|exists:domains,id',
            'category_id' => 'required|exists:categories,id',
            'community_id' => 'required|exists:communities,id',
            'project_id' => 'nullable|exists:projects,id',
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:properties',
            'description' => 'nullable|string',
            'type' => 'required|string',
            'price' => 'required|numeric',
            'bedrooms' => 'nullable|integer',
            'bathrooms' => 'nullable|integer',
            'area_sqft' => 'nullable|numeric',
            'location' => 'nullable|string',
            'status' => 'required|string',
        ]);
        $property = \App\Models\Property::create($validated);
        return response()->json($property, 201);
    }

    public function show(string $id)
    {
        return response()->json(\App\Models\Property::with(['category', 'community', 'project'])->findOrFail($id));
    }

    public function update(Request $request, string $id)
    {
        $property = \App\Models\Property::findOrFail($id);
        $validated = $request->validate([
            'domain_id' => 'sometimes|exists:domains,id',
            'category_id' => 'sometimes|exists:categories,id',
            'community_id' => 'sometimes|exists:communities,id',
            'project_id' => 'nullable|exists:projects,id',
            'title' => 'sometimes|string|max:255',
            'slug' => 'sometimes|string|max:255|unique:properties,slug,'.$id,
            'description' => 'nullable|string',
            'type' => 'sometimes|string',
            'price' => 'sometimes|numeric',
            'bedrooms' => 'nullable|integer',
            'bathrooms' => 'nullable|integer',
            'area_sqft' => 'nullable|numeric',
            'location' => 'nullable|string',
            'status' => 'sometimes|string',
        ]);
        $property->update($validated);
        return response()->json($property);
    }

    public function destroy(string $id)
    {
        \App\Models\Property::findOrFail($id)->delete();
        return response()->json(['message' => 'Property deleted successfully']);
    }
}
