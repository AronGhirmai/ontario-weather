'use client';

import Link from 'next/link';
import { CityWeather } from '@/lib/types';
import AlertBadge from './AlertBadge';
import TemperatureDisplay from './TemperatureDisplay';

interface CityCardProps {
    city: CityWeather;
    index: number;
}

export default function CityCard({ city, index }: CityCardProps) {
    return (
        <Link
            href={`/city/${city.id}`}
            className="block h-full"
            style={{ animationDelay: `${0.05 * (index + 1)}s` }}
        >
            <article
                className={`
                    h-full relative p-6 rounded-3xl overflow-hidden shadow-lg card-hover animated-bg
                    ${city.error ? 'bg-gray-100 dark:bg-gray-800' : ''}
                `}
                style={!city.error && city.weather ? {
                    background: `var(--theme-${city.weather.theme}-bg)`,
                    color: `var(--theme-${city.weather.theme}-text)`
                } : {}}>
                <AlertBadge count={city.weather?.alertsCount || 0} />
                {city.error ? (
                    <div className="flex flex-col items-center justify-center p-8 text-gray-500">
                        <span className="text-2xl mb-2">⚠️</span>
                        <div>Failed to load {city.name}</div>
                    </div>
                ) : (
                    <>
                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <h2 className="text-2xl font-semibold mb-1">{city.name}</h2>
                                <p className="opacity-90 font-medium">{city.weather?.condition}</p>
                            </div>
                            <div className="text-4xl font-bold tracking-tighter">
                                <TemperatureDisplay celsius={city.weather?.temp || 0} showUnit={false} />
                            </div>
                        </div>

                        <div className="flex justify-between items-end opacity-90 text-sm font-medium mt-auto">
                            <div className="flex gap-3">
                                <span>H:<TemperatureDisplay celsius={city.weather?.high || 0} showUnit={false} /></span>
                                <span>L:<TemperatureDisplay celsius={city.weather?.low || 0} showUnit={false} /></span>
                            </div>
                            <div>
                                {city.weather?.precip !== undefined && city.weather.precip > 0 ? (
                                    <span>💧 {city.weather.precip}%</span>
                                ) : null}
                            </div>
                        </div>
                    </>
                )}
            </article>
        </Link>
    );
}
