import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ONTARIO_CITIES, getForecast, getWeatherCondition } from '@/lib/weather-service';
import { getAlerts } from '@/lib/weather-service-server';
import FavoriteButton from '@/components/FavoriteButton';
import TrackCityButton from '@/components/TrackCityButton';
import AlertsList from '@/components/AlertsList';

export default async function CityPage({
    params,
    searchParams
}: {
    params: Promise<{ id: string }>,
    searchParams: Promise<{ name?: string, region?: string }>
}) {
    const { id } = await params;
    const { name, region } = await searchParams;

    console.log('CityPage params:', { id, name, region });

    // Ensure ID is decoded (e.g., %2C -> ,)
    const decodedId = decodeURIComponent(id);
    console.log('Decoded ID:', decodedId);

    // 3. Try to find in static list OR parse coordinates
    let city = ONTARIO_CITIES.find((c) => c.id === decodedId);

    if (!city && decodedId.includes(',')) {
        const [latStr, lonStr] = decodedId.split(',');
        const lat = parseFloat(latStr);
        const lon = parseFloat(lonStr);

        if (!isNaN(lat) && !isNaN(lon)) {
            city = {
                id: decodedId,
                name: name || 'Unknown Location',
                lat,
                lon,
                region: region || 'Ontario'
            };
        }
    }

    if (!city) {
        notFound();
    }

    const weatherData = await getForecast(city.lat, city.lon);
    const current = weatherData.current;
    const condition = getWeatherCondition(current.weather_code);

    // Fetch alerts (currently mocked, but wired up)
    const alerts = await getAlerts(city.lat, city.lon);

    const hourly = weatherData.hourly;
    const daily = weatherData.daily;

    // Process next 24 hours
    const hourlyData = hourly.time.slice(0, 24).map((time: string, i: number) => ({
        time: new Date(time).toLocaleTimeString('en-US', { hour: 'numeric', hour12: true }),
        temp: Math.round(hourly.temperature_2m[i]),
        precip: hourly.precipitation_probability[i],
        code: hourly.weather_code[i]
    }));

    // Process next 7 days
    const dailyData = daily.time.slice(0, 7).map((time: string, i: number) => ({
        date: new Date(time).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
        max: Math.round(daily.temperature_2m_max[i]),
        min: Math.round(daily.temperature_2m_min[i]),
        precip: daily.precipitation_probability_max[i],
        code: daily.weather_code[i]
    }));

    return (
        <main
            className="min-h-screen text-white p-6 pb-20 animated-bg"
            style={{
                background: `var(--theme-${condition.theme}-bg)`,
                color: `var(--theme-${condition.theme}-text)`
            }}
        >
            <header className="flex items-center justify-between mb-8 fade-in-up">
                <Link href="/" className="p-2 rounded-full bg-black/10 backdrop-blur hover:bg-black/20 transition-colors">
                    ← Back
                </Link>
                <div className="text-sm font-medium opacity-80">{city.region}</div>
                <div className="w-10 flex justify-end">
                    <FavoriteButton city={city} />
                </div>
            </header>

            {/* Hero Section */}
            <section className="flex flex-col items-center justify-center py-10 text-center fade-in-up" style={{ animationDelay: '0.1s' }}>
                <h1 className="text-4xl font-bold mb-2 float-animation">{city.name}</h1>
                <div className="text-8xl font-light tracking-tighter mb-4">
                    {Math.round(current.temperature_2m)}°
                </div>
                <div className="flex gap-2 mb-4"> {/* Added this div for buttons */}
                    <TrackCityButton city={city} />
                    {/* FavoriteButton is already in the header, removed from here to avoid duplication */}
                </div>
                <div className="text-xl font-medium opacity-90 mb-1">{condition.text}</div>
                <div className="flex gap-4 text-sm font-medium opacity-80">
                    <span>H:{Math.round(daily.temperature_2m_max[0])}°</span>
                    <span>L:{Math.round(daily.temperature_2m_min[0])}°</span>
                </div>
            </section>

            {/* Alerts Section */}
            <AlertsList alerts={alerts} />

            {/* Hourly Forecast Carousel */}
            <section className="glass-panel mb-6 overflow-x-auto fade-in-up" style={{ animationDelay: '0.2s' }}>
                <h2 className="text-sm font-bold uppercase opacity-80 mb-4 sticky left-0">Hourly Forecast</h2>
                <div className="flex gap-6 min-w-max pb-2">
                    {hourlyData.map((hour: any, i: number) => (
                        <div key={i} className="flex flex-col items-center gap-2">
                            <span className="text-sm font-medium whitespace-nowrap">{i === 0 ? 'Now' : hour.time}</span>
                            <span className="text-2xl font-bold">{hour.temp}°</span>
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
                    {dailyData.map((day: any, i: number) => (
                        <div key={i} className="flex items-center justify-between">
                            <div className="w-24 font-medium">{i === 0 ? 'Today' : day.date.split(',')[0]}</div>
                            <div className="flex-1 flex justify-center opacity-80 text-sm">
                                {day.precip > 20 ? `💧 ${day.precip}%` : ''}
                            </div>
                            <div className="flex items-center gap-4 w-32 justify-end">
                                <span className="opacity-60">{day.min}°</span>
                                <div className="w-16 h-1 bg-white/20 rounded-full overflow-hidden relative">
                                    {/* Simple visual bar for temp range could go here, for now just numbers */}
                                    <div className="absolute inset-0 bg-white/40"></div>
                                </div>
                                <span className="font-bold">{day.max}°</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
}
