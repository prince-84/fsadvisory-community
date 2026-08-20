<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Amenity;

class AmenitiesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $amenities = [
            'Swimming Pool',
            'Gymnasium',
            'Kids Play Area',
            'BBQ Area',
            '24/7 Security',
            'Covered Parking',
            'Balcony',
            'Built-in Wardrobes',
            'Central A/C',
            'Concierge Service',
            'Maid Room',
            'Private Garden',
            'Private Pool',
            'Shared Spa',
            'View of Water',
            'View of Landmark',
            'Pets Allowed',
            'Study Room',
            'Walk-in Closet',
            'Retail Centers',
            'Dining Outlets',
            'Parks and Leisure Areas'
        ];

        foreach ($amenities as $amenityName) {
            Amenity::firstOrCreate(
                ['name' => $amenityName]
            );
        }
    }
}
