<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Page;

class PageController extends Controller
{
    public function index(Request $request)
    {
        $query = Page::with('domain');
        if ($request->has('domain_name')) {
            $query->whereHas('domain', function($q) use ($request) {
                $q->where('domain_name', $request->domain_name);
            });
        }
        return response()->json($query->latest()->get());
    }

    public function store(Request $request)
    {
        $data = $request->all();
        if ($request->has('meta_data') && is_string($request->meta_data)) {
            $data['meta_data'] = json_decode($request->meta_data, true);
        }

        $validated = \Illuminate\Support\Facades\Validator::make($data, [
            'domain_id' => 'required|exists:domains,id',
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:pages',
            'content' => 'nullable|string',
            'seo_title' => 'nullable|string|max:255',
            'seo_description' => 'nullable|string',
            'meta_data' => 'nullable|array',
            'cover_image' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
            'location_image' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
            'agent_image' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
            'agent_stat1_icon' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
            'agent_stat2_icon' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
            'agent_stat3_icon' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
            'agent_stat4_icon' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
        ])->validate();
        
        if ($request->hasFile('cover_image')) {
            $path = $request->file('cover_image')->store('pages/covers', 'public');
            if (!isset($validated['meta_data'])) {
                $validated['meta_data'] = [];
            }
            $validated['meta_data']['cover_image'] = '/storage/' . $path;
        }

        if ($request->hasFile('location_image')) {
            $path = $request->file('location_image')->store('pages/locations', 'public');
            if (!isset($validated['meta_data'])) {
                $validated['meta_data'] = [];
            }
            $validated['meta_data']['location_image'] = '/storage/' . $path;
        }

        $agentFiles = ['agent_image', 'agent_stat1_icon', 'agent_stat2_icon', 'agent_stat3_icon', 'agent_stat4_icon'];
        foreach ($agentFiles as $fileKey) {
            if ($request->hasFile($fileKey)) {
                $path = $request->file($fileKey)->store('pages/agents', 'public');
                if (!isset($validated['meta_data'])) {
                    $validated['meta_data'] = [];
                }
                $validated['meta_data'][$fileKey] = '/storage/' . $path;
            }
            unset($validated[$fileKey]);
        }

        unset($validated['cover_image']);
        unset($validated['location_image']);
        $page = Page::create($validated);
        return response()->json($page, 201);
    }

    public function show(string $id)
    {
        return response()->json(Page::findOrFail($id));
    }

    public function update(Request $request, string $id)
    {
        $page = Page::findOrFail($id);
        
        $data = $request->all();
        if ($request->has('meta_data') && is_string($request->meta_data)) {
            $data['meta_data'] = json_decode($request->meta_data, true);
        }

        $validated = \Illuminate\Support\Facades\Validator::make($data, [
            'domain_id' => 'sometimes|required|exists:domains,id',
            'title' => 'sometimes|required|string|max:255',
            'slug' => 'sometimes|required|string|max:255|unique:pages,slug,' . $id,
            'content' => 'nullable|string',
            'seo_title' => 'nullable|string|max:255',
            'seo_description' => 'nullable|string',
            'meta_data' => 'nullable|array',
            'cover_image' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
            'location_image' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
            'agent_image' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
            'agent_stat1_icon' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
            'agent_stat2_icon' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
            'agent_stat3_icon' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
            'agent_stat4_icon' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp|max:5120',
        ])->validate();
        
        if ($request->hasFile('cover_image')) {
            $path = $request->file('cover_image')->store('pages/covers', 'public');
            if (!isset($validated['meta_data'])) {
                $validated['meta_data'] = [];
            }
            $validated['meta_data']['cover_image'] = '/storage/' . $path;
        }

        if ($request->hasFile('location_image')) {
            $path = $request->file('location_image')->store('pages/locations', 'public');
            if (!isset($validated['meta_data'])) {
                $validated['meta_data'] = [];
            }
            $validated['meta_data']['location_image'] = '/storage/' . $path;
        }

        $agentFiles = ['agent_image', 'agent_stat1_icon', 'agent_stat2_icon', 'agent_stat3_icon', 'agent_stat4_icon'];
        foreach ($agentFiles as $fileKey) {
            if ($request->hasFile($fileKey)) {
                $path = $request->file($fileKey)->store('pages/agents', 'public');
                if (!isset($validated['meta_data'])) {
                    $validated['meta_data'] = [];
                }
                $validated['meta_data'][$fileKey] = '/storage/' . $path;
            }
            unset($validated[$fileKey]);
        }

        unset($validated['cover_image']);
        unset($validated['location_image']);
        $page->update($validated);
        return response()->json($page);
    }

    public function destroy(string $id)
    {
        Page::findOrFail($id)->delete();
        return response()->json(['message' => 'Page deleted successfully']);
    }
}
