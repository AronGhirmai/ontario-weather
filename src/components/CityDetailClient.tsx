'use client';

import { useUnit } from '@/contexts/UnitContext';
import TemperatureDisplay from './TemperatureDisplay';

interface CityDetailClientProps {
    currentTemp: number;
    feelsLike: number;
    high: number;
    low: number;
    windSpeed: number;
    humidity: number;
    sunrise: string;
    sunset: string;
    hourlyData: Array<{ time: string; temp: number; precip: number }>;
    dailyData: Array<{ date: string; max: number; min: number; precip: number }>;
}

export default function CityDetailClient({
    currentTemp,
    feelsLike,
    high,
    low,
    windSpeed,
    humidity,
    sunrise,
    sunset,
    hourlyData,
    dailyData
}: CityDetailClientProps) {
    const { unit } = useUnit();

    return (
        <>
            {/* Hero Section with Temperature */}
            <div className="text-8xl font-light tracking-tighter mb-4">
                <TemperatureDisplay celsius={currentTemp} showUnit={false} />
            </div>
            <div className="flex gap-4 text-sm font-medium opacity-80 mb-6">
                <span>H:<TemperatureDisplay celsius={high} showUnit={false} /></span>
                <span>L:<TemperatureDisplay celsius={low} showUnit={false} /></span>
            </div>

            {/* Weather Details Section */}
            <section className="glass-panel mb-6 fade-in-up" style={{ animationDelay: '0.15s' }}>
                <h2 className="text-sm font-bold uppercase opacity-80 mb-4">Details</h2>
                <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col">
                        <span className="text-xs opacity-60 mb-1">Feels Like</span>
                        <span className="text-xl font-bold">
                            <TemperatureDisplay celsius={feelsLike} showUnit={false} />
                        </span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs opacity-60 mb-1">Humidity</span>
                        <span className="text-xl font-bold">{humidity}%</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs opacity-60 mb-1">Wind Speed</span>
                        <span className="text-xl font-bold">{Math.round(windSpeed)} km/h</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs opacity-60 mb-1">Sunrise</span>
                        <span className="text-xl font-bold">{sunrise}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs opacity-60 mb-1">Sunset</span>
                        <span className="text-xl font-bold">{sunset}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs opacity-60 mb-1">High / Low</span>
                        <span className="text-xl font-bold">
                            <TemperatureDisplay celsius={high} showUnit={false} /> / <TemperatureDisplay celsius={low} showUnit={false} />
                        </span>
                    </div>
                </div>
            </section>

            {/* Hourly Forecast Carousel */}
            <section className="glass-panel mb-6 overflow-x-auto fade-in-up" style={{ animationDelay: '0.2s' }}>
                <h2 className="text-sm font-bold uppercase opacity-80 mb-4 sticky left-0">Hourly Forecast</h2>
                <div className="flex gap-6 min-w-max pb-2">
                    {hourlyData.map((hour, i) => (
                        <div key={i} className="flex flex-col items-center gap-2">
                            <span className="text-sm font-medium whitespace-nowrap">{i === 0 ? 'Now' : hour.time}</span>
                            <span className="text-2xl font-bold">
                                <TemperatureDisplay celsius={hour.temp} showUnit={false} />
                            </span>
                            <span className="text-xs opacity-80">
                                {hour.precip > 0 ? `${hour.precip}%` : ''}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Daily Forecast List */}
            <section className="glass-panel fade-in-up" style={{ animationDelay: '0.3s' }}>
                <h2 className="text-sm font-bold uppercase opacity-80 mb-4">7-Day Forecast</h2>
                <div className="flex flex-col gap-4">
                    {dailyData.map((day, i) => (
                        <div key={i} className="flex items-center justify-between">
                            <div className="w-24 font-medium">{i === 0 ? 'Today' : day.date.split(',')[0]}</div>
                            <div className="flex-1 flex justify-center opacity-80 text-sm">
                                {day.precip > 20 ? `💧 ${day.precip}%` : ''}
                            </div>
                            <div className="flex items-center gap-4 w-32 justify-end">
                                <span className="opacity-60">
                                    <TemperatureDisplay celsius={day.min} showUnit={false} />
                                </span>
                                <div className="w-16 h-1 bg-white/20 rounded-full overflow-hidden relative">
                                    <div className="absolute inset-0 bg-white/40"></div>
                                </div>
                                <span className="font-bold">
                                    <TemperatureDisplay celsius={day.max} showUnit={false} />
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}
