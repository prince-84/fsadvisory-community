<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = \App\Models\Project::with(['developer', 'community', 'amenities']);
        if ($request->has('property_type')) {
            $query->where('property_type', $request->property_type);
        }
        if ($request->has('domain_id')) {
            $query->where('domain_id', $request->domain_id);
        }
        return response()->json($query->latest()->get());
    }

    public function store(Request $request)
    {
        $data = $request->all();
        // Decode JSON strings if sent via FormData
        if (is_string($request->bedrooms)) $data['bedrooms'] = json_decode($request->bedrooms, true);
        if (is_string($request->attribute_tags)) $data['attribute_tags'] = json_decode($request->attribute_tags, true);
        if (is_string($request->usps)) $data['usps'] = json_decode($request->usps, true);
        if (is_string($request->payment_plan)) $data['payment_plan'] = json_decode($request->payment_plan, true);
        if (is_string($request->amenities)) $data['amenities'] = json_decode($request->amenities, true);
        
        $interior = [];
        $exterior = [];
        if (is_string($request->interior_gallery)) $interior = json_decode($request->interior_gallery, true) ?? [];
        if (is_string($request->exterior_gallery)) $exterior = json_decode($request->exterior_gallery, true) ?? [];

        if (is_string($request->nearby_places)) {
            $nearbyPlacesData = json_decode($request->nearby_places, true) ?? [];
            if ($request->hasFile('nearby_places_images')) {
                $images = $request->file('nearby_places_images');
                foreach ($images as $catIndex => $catImages) {
                    foreach ($catImages as $itemIndex => $file) {
                        $path = $file->store('nearby_places', 'public');
                        $nearbyPlacesData[$catIndex]['items'][$itemIndex]['image'] = '/storage/' . $path;
                    }
                }
            }
            $data['nearby_places'] = $nearbyPlacesData;
        }

        $validator = \Illuminate\Support\Facades\Validator::make($data, [
            'property_type' => 'nullable|string|in:offplan,listing',
            'parent_project_id' => 'nullable|exists:projects,id',
            'domain_id' => 'required|exists:domains,id',
            'developer_id' => 'required|exists:developers,id',
            'community_id' => 'required|exists:communities,id',
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:projects',
            'headline' => 'nullable|string|max:255',
            'project_logo' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg|max:2048',
            'market' => 'nullable|string',
            'bedrooms' => 'nullable|array',
            'price_per_sqft' => 'nullable|numeric',
            'completion_year' => 'nullable|integer',
            'completion_quarter' => 'nullable|string',
            'attribute_tags' => 'nullable|array',
            'usps' => 'nullable|array',
            'payment_plan' => 'nullable|array',
            'amenities' => 'nullable|array',
            'amenities.*' => 'exists:amenities,id',
            'attributes_short_content' => 'nullable|string',
            'overview_image_short_content' => 'nullable|string',
            'latitude' => 'nullable|numeric',
            'longitude' => 'nullable|numeric',
            'cover_image' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg|max:2048',
            'interior_gallery_files.*' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg|max:2048',
            'exterior_gallery_files.*' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg|max:2048',
            'meta_title' => 'nullable|string|max:255',
            'meta_description' => 'nullable|string',
            'keywords' => 'nullable|string|max:255',
            'heading_1' => 'nullable|string|max:255',
            'nearby_places' => 'nullable|array',
            'nearby_places_images.*.*' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg|max:2048',
            'description' => 'nullable|string',
            'location' => 'nullable|string',
            'status' => 'nullable|string',
            'publish_status' => 'nullable|string|in:Draft,Published',
            'starting_price' => 'nullable|numeric',
            'handover_date' => 'nullable|date',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $validated = $validator->validated();

        if ($request->hasFile('project_logo')) {
            $path = $request->file('project_logo')->store('project_logos', 'public');
            $validated['project_logo'] = '/storage/' . $path;
        }

        if ($request->hasFile('cover_image')) {
            $path = $request->file('cover_image')->store('cover_images', 'public');
            $validated['cover_image'] = '/storage/' . $path;
        }

        if ($request->hasFile('interior_gallery_files')) {
            foreach ($request->file('interior_gallery_files') as $file) {
                $path = $file->store('galleries/interior', 'public');
                $interior[] = '/storage/' . $path;
            }
        }
        $validated['interior_gallery'] = $interior;

        if ($request->hasFile('exterior_gallery_files')) {
            foreach ($request->file('exterior_gallery_files') as $file) {
                $path = $file->store('galleries/exterior', 'public');
                $exterior[] = '/storage/' . $path;
            }
        }
        $validated['exterior_gallery'] = $exterior;

        $project = \App\Models\Project::create($validated);
        
        if (isset($data['amenities'])) {
            $project->amenities()->sync($data['amenities']);
        }

        return response()->json($project, 201);
    }

    public function show(string $id)
    {
        return response()->json(\App\Models\Project::with(['developer', 'community', 'amenities'])->findOrFail($id));
    }

    public function update(Request $request, string $id)
    {
        $project = \App\Models\Project::findOrFail($id);
        
        $data = $request->all();
        if ($request->has('bedrooms') && is_string($request->bedrooms)) $data['bedrooms'] = json_decode($request->bedrooms, true);
        if (request()->has('attribute_tags') && is_string($request->attribute_tags)) $data['attribute_tags'] = json_decode($request->attribute_tags, true);
        if (request()->has('usps') && is_string($request->usps)) $data['usps'] = json_decode($request->usps, true);
        if (request()->has('payment_plan') && is_string($request->payment_plan)) $data['payment_plan'] = json_decode($request->payment_plan, true);
        if (request()->has('amenities') && is_string($request->amenities)) $data['amenities'] = json_decode($request->amenities, true);

        $interior = [];
        $exterior = [];
        if ($request->has('interior_gallery') && is_string($request->interior_gallery)) $interior = json_decode($request->interior_gallery, true) ?? [];
        if ($request->has('exterior_gallery') && is_string($request->exterior_gallery)) $exterior = json_decode($request->exterior_gallery, true) ?? [];

        if ($request->has('nearby_places') && is_string($request->nearby_places)) {
            $nearbyPlacesData = json_decode($request->nearby_places, true) ?? [];
            if ($request->hasFile('nearby_places_images')) {
                $images = $request->file('nearby_places_images');
                foreach ($images as $catIndex => $catImages) {
                    foreach ($catImages as $itemIndex => $file) {
                        $path = $file->store('nearby_places', 'public');
                        $nearbyPlacesData[$catIndex]['items'][$itemIndex]['image'] = '/storage/' . $path;
                    }
                }
            }
            $data['nearby_places'] = $nearbyPlacesData;
        }

        $validator = \Illuminate\Support\Facades\Validator::make($data, [
            'property_type' => 'nullable|string|in:offplan,listing',
            'parent_project_id' => 'nullable|exists:projects,id',
            'domain_id' => 'sometimes|exists:domains,id',
            'developer_id' => 'sometimes|exists:developers,id',
            'community_id' => 'sometimes|exists:communities,id',
            'title' => 'sometimes|string|max:255',
            'slug' => 'sometimes|string|max:255|unique:projects,slug,'.$id,
            'headline' => 'nullable|string|max:255',
            'project_logo' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg|max:2048',
            'market' => 'nullable|string',
            'bedrooms' => 'nullable|array',
            'price_per_sqft' => 'nullable|numeric',
            'completion_year' => 'nullable|integer',
            'completion_quarter' => 'nullable|string',
            'attribute_tags' => 'nullable|array',
            'usps' => 'nullable|array',
            'payment_plan' => 'nullable|array',
            'amenities' => 'nullable|array',
            'amenities.*' => 'exists:amenities,id',
            'attributes_short_content' => 'nullable|string',
            'overview_image_short_content' => 'nullable|string',
            'latitude' => 'nullable|numeric',
            'longitude' => 'nullable|numeric',
            'cover_image' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg|max:2048',
            'interior_gallery_files.*' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg|max:2048',
            'exterior_gallery_files.*' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg|max:2048',
            'meta_title' => 'nullable|string|max:255',
            'meta_description' => 'nullable|string',
            'keywords' => 'nullable|string|max:255',
            'heading_1' => 'nullable|string|max:255',
            'nearby_places' => 'nullable|array',
            'nearby_places_images.*.*' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg|max:2048',
            'description' => 'nullable|string',
            'location' => 'nullable|string',
            'status' => 'nullable|string',
            'publish_status' => 'nullable|string|in:Draft,Published',
            'starting_price' => 'nullable|numeric',
            'handover_date' => 'nullable|date',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $validated = $validator->validated();

        if ($request->hasFile('project_logo')) {
            $path = $request->file('project_logo')->store('project_logos', 'public');
            $validated['project_logo'] = '/storage/' . $path;
        }

        if ($request->hasFile('cover_image')) {
            $path = $request->file('cover_image')->store('cover_images', 'public');
            $validated['cover_image'] = '/storage/' . $path;
        }

        if ($request->hasFile('interior_gallery_files')) {
            foreach ($request->file('interior_gallery_files') as $file) {
                $path = $file->store('galleries/interior', 'public');
                $interior[] = '/storage/' . $path;
            }
        }
        if ($request->has('interior_gallery') || $request->hasFile('interior_gallery_files')) {
            $validated['interior_gallery'] = $interior;
            $removedInterior = array_diff($project->interior_gallery ?? [], $interior);
            foreach ($removedInterior as $fileUrl) {
                $path = str_replace('/storage/', '', $fileUrl);
                \Illuminate\Support\Facades\Storage::disk('public')->delete($path);
            }
        }

        if ($request->hasFile('exterior_gallery_files')) {
            foreach ($request->file('exterior_gallery_files') as $file) {
                $path = $file->store('galleries/exterior', 'public');
                $exterior[] = '/storage/' . $path;
            }
        }
        if ($request->has('exterior_gallery') || $request->hasFile('exterior_gallery_files')) {
            $validated['exterior_gallery'] = $exterior;
            $removedExterior = array_diff($project->exterior_gallery ?? [], $exterior);
            foreach ($removedExterior as $fileUrl) {
                $path = str_replace('/storage/', '', $fileUrl);
                \Illuminate\Support\Facades\Storage::disk('public')->delete($path);
            }
        }

        $project->update($validated);
        
        if (isset($data['amenities'])) {
            $project->amenities()->sync($data['amenities']);
        }

        return response()->json($project);
    }

    public function destroy(string $id)
    {
        \App\Models\Project::findOrFail($id)->delete();
        return response()->json(['message' => 'Project deleted successfully']);
    }
}
