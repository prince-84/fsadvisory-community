<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class DeveloperController extends Controller
{
    public function index()
    {
        return response()->json(\App\Models\Developer::latest()->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:developers',
            'logo_url' => 'nullable|string',
            'description' => 'nullable|string',
        ]);
        $developer = \App\Models\Developer::create($validated);
        return response()->json($developer, 201);
    }

    public function show(string $id)
    {
        return response()->json(\App\Models\Developer::findOrFail($id));
    }

    public function update(Request $request, string $id)
    {
        $developer = \App\Models\Developer::findOrFail($id);
        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'slug' => 'sometimes|required|string|max:255|unique:developers,slug,' . $id,
            'logo_url' => 'nullable|string',
            'description' => 'nullable|string',
        ]);
        $developer->update($validated);
        return response()->json($developer);
    }

    public function destroy(string $id)
    {
        \App\Models\Developer::findOrFail($id)->delete();
        return response()->json(['message' => 'Developer deleted successfully']);
    }
}
