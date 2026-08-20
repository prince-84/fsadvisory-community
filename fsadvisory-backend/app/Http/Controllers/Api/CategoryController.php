<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(\App\Models\Category::latest()->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:categories',
        ]);
        $category = \App\Models\Category::create($validated);
        return response()->json($category, 201);
    }

    public function show(string $id)
    {
        return response()->json(\App\Models\Category::findOrFail($id));
    }

    public function update(Request $request, string $id)
    {
        $category = \App\Models\Category::findOrFail($id);
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'slug' => 'sometimes|string|max:255|unique:categories,slug,'.$id,
        ]);
        $category->update($validated);
        return response()->json($category);
    }

    public function destroy(string $id)
    {
        \App\Models\Category::findOrFail($id)->delete();
        return response()->json(['message' => 'Category deleted successfully']);
    }
}
