<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class DomainController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(\App\Models\Domain::latest()->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'domain_name' => 'required|string|max:255|unique:domains',
            'is_active' => 'required|boolean',
        ]);
        $domain = \App\Models\Domain::create($validated);
        return response()->json($domain, 201);
    }

    public function show(string $id)
    {
        return response()->json(\App\Models\Domain::findOrFail($id));
    }

    public function update(Request $request, string $id)
    {
        $domain = \App\Models\Domain::findOrFail($id);
        $validated = $request->validate([
            'domain_name' => 'sometimes|string|max:255|unique:domains,domain_name,'.$id,
            'is_active' => 'sometimes|boolean',
        ]);
        $domain->update($validated);
        return response()->json($domain);
    }

    public function destroy(string $id)
    {
        \App\Models\Domain::findOrFail($id)->delete();
        return response()->json(['message' => 'Domain deleted successfully']);
    }
}
