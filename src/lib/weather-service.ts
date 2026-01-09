import { Location, CurrentWeather, HourlyForecast, DailyForecast } from './types';

const BASE_URL = 'https://api.open-meteo.com/v1/forecast';

// Seed data for Ontario cities
export const ONTARIO_CITIES: Location[] = [
    { id: 'toronto', name: 'Toronto', lat: 43.7001, lon: -79.4163, region: 'GTA' },
    { id: 'ottawa', name: 'Ottawa', lat: 45.4112, lon: -75.6981, region: 'Eastern' },
    { id: 'muskoka', name: 'Muskoka', lat: 45.0945, lon: -79.5298, region: 'Cottage Country' },
    { id: 'thunderbay', name: 'Thunder Bay', lat: 48.4064, lon: -89.2598, region: 'Northern' },
    { id: 'windsor', name: 'Windsor', lat: 42.3001, lon: -83.0165, region: 'Southwestern' },
    { id: 'kingston', name: 'Kingston', lat: 44.2298, lon: -76.4860, region: 'Eastern' },
    { id: 'london', name: 'London', lat: 42.9834, lon: -81.2330, region: 'Southwestern' },
    { id: 'sudbury', name: 'Sudbury', lat: 46.49, lon: -81.01, region: 'Northern' },
    { id: 'niagara', name: 'Niagara Falls', lat: 43.1001, lon: -79.0663, region: 'Niagara' },
    { id: 'barrie', name: 'Barrie', lat: 44.4001, lon: -79.6663, region: 'Central' },
];

export async function getForecast(lat: number, lon: number) {
    const params = new URLSearchParams({
        latitude: lat.toString(),
        longitude: lon.toString(),
        current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m',
        hourly: 'temperature_2m,weather_code,precipitation_probability',
        daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset',
        timezone: 'America/Toronto',
    });

    const res = await fetch(`${BASE_URL}?${params.toString()}`, { next: { revalidate: 300 } });

    if (!res.ok) {
        throw new Error('Failed to fetch weather data');
    }

    return res.json();
}

// MOCK_ALERTS definition remains here for shared type usage if needed, 
// but getAlerts logic moves to server file.


// Mock alerts for testing UI
export const MOCK_ALERTS = [
    {
        id: 'mock-1',
        title: 'Severe Thunderstorm Watch',
        severity: 'watch',
        description: 'Conditions are favorable for the development of severe thunderstorms capable of producing strong wind gusts and large hail.',
        effective: new Date().toISOString(),
        expires: new Date(Date.now() + 3600000 * 4).toISOString(), // +4 hours
        areaDesc: 'City of Toronto'
    },
    {
        id: 'mock-2',
        title: 'Frost Advisory',
        severity: 'advisory',
        description: 'Patchy frost expected tonight as temperatures dip near freezing.',
        effective: new Date().toISOString(),
        expires: new Date(Date.now() + 3600000 * 12).toISOString(),
        areaDesc: 'Muskoka'
    }
] as const;

// Helper to map OpenMeteo codes to our internal/display format
export function getWeatherCondition(code: number): { text: string; theme: string } {
    // WMO Weather interpretation codes (WW)
    // 0: Clear sky
    // 1, 2, 3: Mainly clear, partly cloudy, and overcast
    // 45, 48: Fog
    // 51, 53, 55: Drizzle
    // 61, 63, 65: Rain
    // 71, 73, 75: Snow
    // ... etc

    if (code === 0) return { text: 'Clear', theme: 'clear' };
    if (code >= 1 && code <= 3) return { text: 'Cloudy', theme: 'cloudy' };
    if (code >= 45 && code <= 48) return { text: 'Fog', theme: 'fog' };
    if (code >= 51 && code <= 67) return { text: 'Rain', theme: 'rain' };
    if (code >= 71 && code <= 86) return { text: 'Snow', theme: 'snow' };
    if (code >= 95) return { text: 'Thunderstorm', theme: 'thunder' };

    return { text: 'Unknown', theme: 'clear' };
}
