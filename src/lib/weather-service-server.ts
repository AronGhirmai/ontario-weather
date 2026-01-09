import { cookies } from 'next/headers';
import { MOCK_ALERTS } from './weather-service';

/**
 * Fetch active weather alerts for a location.
 * Notes: OpenMeteo doesn't always have alerts for every location globally, 
 * but we'll wire it up.
 */
export async function getAlerts(lat: number, lon: number) {
    const cookieStore = await cookies();
    const simulate = cookieStore.get('weather_simulation_mode')?.value === 'true';

    if (simulate) {
        return [...MOCK_ALERTS];
    }

    return [];
}
