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
            $table->string('headline')->nullable()->after('slug');
            $table->string('project_logo')->nullable()->after('headline');
            $table->string('market')->nullable()->after('project_logo');
            $table->json('bedrooms')->nullable()->after('market');
            $table->decimal('price_per_sqft', 10, 2)->nullable()->after('bedrooms');
            $table->integer('completion_year')->nullable()->after('price_per_sqft');
            $table->string('completion_quarter')->nullable()->after('completion_year');
            $table->json('attribute_tags')->nullable()->after('completion_quarter');
            $table->json('usps')->nullable()->after('attribute_tags');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('projects', function (Blueprint $table) {
            $table->dropColumn([
                'headline', 'project_logo', 'market', 'bedrooms', 
                'price_per_sqft', 'completion_year', 'completion_quarter', 
                'attribute_tags', 'usps'
            ]);
        });
    }
};
