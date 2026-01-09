'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useFavorites } from '@/hooks/useFavorites';
import { getForecast, getWeatherCondition } from '@/lib/weather-service';
import TemperatureDisplay from './TemperatureDisplay';

export default function FavoritesSection() {
    const { favorites, isLoaded } = useFavorites();
    const [weatherData, setWeatherData] = useState<Record<string, any>>({});

    useEffect(() => {
        if (!isLoaded || favorites.length === 0) return;

        // Fetch weather for all favorites
        favorites.forEach(async (city) => {
            try {
                const data = await getForecast(city.lat, city.lon);
                const current = data.current;
                const condition = getWeatherCondition(current.weather_code);

                setWeatherData(prev => ({
                    ...prev,
                    [city.id]: {
                        temp: Math.round(current.temperature_2m),
                        condition: condition.text,
                        theme: condition.theme,
                        precip: data.daily.precipitation_probability_max[0]
                    } // Simple object storage
                }));
            } catch (e) {
                console.error('Error fetching favorites weather', e);
            }
        });

    }, [favorites, isLoaded]);

    if (!isLoaded) {
        return (
            <section className="mb-8">
                <h2 className="text-xl font-bold mb-4 px-2">Favorites</h2>
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                    Loading...
                </div>
            </section>
        );
    }

    if (favorites.length === 0) {
        return (
            <section className="mb-8">
                <h2 className="text-xl font-bold mb-4 px-2">Favorites</h2>
                <div className="text-center py-8 text-gray-500 dark:text-gray-400 rounded-2xl bg-white/50 dark:bg-black/20 backdrop-blur">
                    <p className="text-lg mb-2">No favorites yet</p>
                    <p className="text-sm opacity-80">Add cities to your favorites to see them here</p>
                </div>
            </section>
        );
    }

    return (
        <section className="mb-8">
            <h2 className="text-xl font-bold mb-4 px-2">Favorites</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {favorites.map((city) => {
                    const weather = weatherData[city.id];
                    return (
                        <Link key={city.id} href={`/city/${city.id}`}>
                            <article
                                className="p-4 rounded-2xl shadow-sm text-white transition-transform hover:scale-[1.02] active:scale-95 flex justify-between items-center"
                                style={{
                                    background: weather ? `var(--theme-${weather.theme}-bg)` : 'var(--theme-clear-bg)',
                                    color: weather ? `var(--theme-${weather.theme}-text)` : 'white'
                                }}
                            >
                                <div>
                                    <h3 className="font-bold text-lg">{city.name}</h3>
                                    <p className="text-sm opacity-90">{weather ? weather.condition : 'Loading...'}</p>
                                </div>
                                <div className="text-3xl font-bold">
                                    {weather ? <TemperatureDisplay celsius={weather.temp} showUnit={false} /> : '--'}
                                </div>
                            </article>
                        </Link>
                    );
                })}
            </div>
        </section>
    );
}
