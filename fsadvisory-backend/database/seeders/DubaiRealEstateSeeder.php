<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Str;
use App\Models\Developer;
use App\Models\Community;

class DubaiRealEstateSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $developers = [
            'Emaar Properties',
            'Damac Properties',
            'Nakheel',
            'Meraas',
            'Dubai Properties',
            'Sobha Realty',
            'Azizi Developments',
            'Binghatti Developers',
            'Danube Properties',
            'Ellington Properties',
            'Majid Al Futtaim',
            'Aldar Properties'
        ];

        foreach ($developers as $devName) {
            Developer::firstOrCreate(
                ['slug' => Str::slug($devName)],
                [
                    'name' => $devName,
                    'description' => $devName . ' is a premier real estate developer offering luxury properties in the UAE.',
                ]
            );
        }

        $communities = [
            'Downtown Dubai',
            'Dubai Marina',
            'Palm Jumeirah',
            'Dubai Hills Estate',
            'Arabian Ranches',
            'Jumeirah Village Circle (JVC)',
            'Business Bay',
            'Dubai Creek Harbour',
            'Mohammed Bin Rashid City (MBR City)',
            'DAMAC Hills',
            'Jumeirah Golf Estates',
            'Bluewaters Island'
        ];

        foreach ($communities as $comName) {
            Community::firstOrCreate(
                ['slug' => Str::slug($comName)],
                [
                    'name' => $comName,
                    'description' => $comName . ' is one of the most highly sought-after master communities in Dubai, offering a premium lifestyle.',
                ]
            );
        }
    }
}
