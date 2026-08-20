<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class AmenityController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(\App\Models\Amenity::latest()->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'icon' => 'nullable|string',
        ]);
        $amenity = \App\Models\Amenity::create($validated);
        return response()->json($amenity, 201);
    }

    public function show(string $id)
    {
        return response()->json(\App\Models\Amenity::findOrFail($id));
    }

    public function update(Request $request, string $id)
    {
        $amenity = \App\Models\Amenity::findOrFail($id);
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'icon' => 'nullable|string',
        ]);
        $amenity->update($validated);
        return response()->json($amenity);
    }

    public function destroy(string $id)
    {
        \App\Models\Amenity::findOrFail($id)->delete();
        return response()->json(['message' => 'Amenity deleted successfully']);
    }
}
