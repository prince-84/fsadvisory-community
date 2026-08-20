<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('projects', function (Blueprint $table) {
            if (!Schema::hasColumn('projects', 'property_type')) {
                $table->string('property_type')->default('offplan')->after('id');
            }
            if (!Schema::hasColumn('projects', 'parent_project_id')) {
                $table->foreignId('parent_project_id')->nullable()->after('property_type')->constrained('projects')->nullOnDelete();
            }
        });

        Schema::dropIfExists('amenity_property');
        Schema::dropIfExists('properties');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('projects', function (Blueprint $table) {
            $table->dropForeign(['parent_project_id']);
            $table->dropColumn(['property_type', 'parent_project_id']);
        });
    }
};
