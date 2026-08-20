<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class CommunityController extends Controller
{
    public function index()
    {
        return response()->json(\App\Models\Community::latest()->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:communities',
            'image_url' => 'nullable|string',
            'description' => 'nullable|string',
        ]);
        $community = \App\Models\Community::create($validated);
        return response()->json($community, 201);
    }

    public function show(string $id)
    {
        return response()->json(\App\Models\Community::findOrFail($id));
    }

    public function update(Request $request, string $id)
    {
        $community = \App\Models\Community::findOrFail($id);
        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'slug' => 'sometimes|required|string|max:255|unique:communities,slug,' . $id,
            'image_url' => 'nullable|string',
            'description' => 'nullable|string',
        ]);
        $community->update($validated);
        return response()->json($community);
    }

    public function destroy(string $id)
    {
        \App\Models\Community::findOrFail($id)->delete();
        return response()->json(['message' => 'Community deleted successfully']);
    }
}
