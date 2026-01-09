'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import Link from 'next/link';
import { CityWeather } from '@/lib/types';

interface MapViewProps {
    cities: CityWeather[];
}

export default function LeafletMapComponent({ cities }: MapViewProps) {
    const [isClient, setIsClient] = useState(false);
    const [L, setL] = useState<typeof import('leaflet') | null>(null);

    useEffect(() => {
        // Dynamically import Leaflet only on client
        import('leaflet').then((leaflet) => {
            setL(leaflet.default);
            setIsClient(true);
        });
    }, []);

    // Helper to create emoji icons - only call when L is available
    const createWeatherIcon = (weather?: CityWeather['weather']) => {
        if (!L) return undefined;

        let emoji = '📍';
        let className = 'text-6xl filter drop-shadow-lg';

        if (weather) {
            if (weather.alertsCount > 0) {
                emoji = '⚠️';
                className += ' animate-pulse';
            } else if (weather.condition.toLowerCase().includes('sun') || weather.condition.toLowerCase().includes('clear')) {
                emoji = '☀️';
            } else if (weather.condition.toLowerCase().includes('cloud')) {
                emoji = '☁️';
            } else if (weather.condition.toLowerCase().includes('rain') || weather.condition.toLowerCase().includes('drizzle')) {
                emoji = '🌧️';
            } else if (weather.condition.toLowerCase().includes('snow')) {
                emoji = '❄️';
            } else if (weather.condition.toLowerCase().includes('storm')) {
                emoji = '⚡';
            }
        }

        return L.divIcon({
            className: 'bg-transparent border-none',
            html: `
                <div style="width: 60px; height: 60px; display: flex; align-items: center; justify-content: center; background: rgba(255, 255, 255, 0.75); backdrop-filter: blur(2px); border-radius: 50%; box-shadow: 0 4px 6px rgba(0,0,0,0.1); border: 2px solid rgba(255,255,255,0.8);">
                    <div class="${className}" style="line-height: 1; transform: translateY(-2px);">${emoji}</div>
                </div>
            `,
            iconSize: [60, 60],
            iconAnchor: [30, 30],
        });
    };

    // Center roughly on Ontario
    const center: [number, number] = [48.0, -84.0];
    const zoom = 5;

    if (!isClient || !L) {
        return (
            <div className="h-[600px] w-full rounded-3xl bg-slate-200 dark:bg-slate-800 animate-pulse flex items-center justify-center text-slate-400">
                Loading Map...
            </div>
        );
    }

    return (
        <div style={{ height: '600px', width: '100%' }} className="rounded-3xl overflow-hidden shadow-xl border border-white/20 relative z-10 bg-slate-100 dark:bg-slate-900">
            <MapContainer
                center={center}
                zoom={zoom}
                scrollWheelZoom={true}
                style={{ height: '100%', width: '100%' }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                />

                {cities.map((city) => {
                    const icon = createWeatherIcon(city.weather);
                    if (!icon) return null;

                    return (
                        <Marker
                            key={city.id}
                            position={[city.lat, city.lon]}
                            icon={icon}
                        >
                            <Popup className="rounded-xl overflow-hidden">
                                <div className="p-1 min-w-[150px] text-center">
                                    <h3 className="font-bold text-lg mb-1">{city.name}</h3>
                                    {city.weather && (
                                        <div className="mb-2">
                                            <div className="text-2xl font-bold">{city.weather.temp}°</div>
                                            <div className="text-sm opacity-75">{city.weather.condition}</div>
                                            {city.weather.alertsCount > 0 && (
                                                <div className="text-red-500 font-bold text-xs mt-1">
                                                    {city.weather.alertsCount} Active Alert(s)
                                                </div>
                                            )}
                                        </div>
                                    )}
                                    <Link
                                        href={`/city/${city.id}`}
                                        className="block w-full py-1.5 px-3 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </Popup>
                        </Marker>
                    );
                })}
            </MapContainer>
        </div>
    );
}
