'use server';

import { Location } from './types';

const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';

export async function searchCities(query: string): Promise<Location[]> {
    if (query.length < 2) return [];

    const params = new URLSearchParams({
        name: query,
        count: '10',
        language: 'en',
        format: 'json'
    });

    try {
        const res = await fetch(`${GEO_URL}?${params.toString()}`);
        if (!res.ok) throw new Error('Search failed');

        const data = await res.json();
        if (!data.results) return [];

        return data.results.map((item: any) => ({
            id: item.id.toString(),
            name: item.name,
            lat: item.latitude,
            lon: item.longitude,
            region: item.admin1 || item.country, // admin1 is usually province/state
        }));
    } catch (error) {
        console.error('Geocoding error:', error);
        return [];
    }
}
