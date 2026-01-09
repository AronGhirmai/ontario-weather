import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ONTARIO_CITIES, getForecast, getWeatherCondition } from '@/lib/weather-service';
import { getAlerts } from '@/lib/weather-service-server';
import FavoriteButton from '@/components/FavoriteButton';
import TrackCityButton from '@/components/TrackCityButton';
import AlertsList from '@/components/AlertsList';
import CityDetailClient from '@/components/CityDetailClient';
import RefreshButton from '@/components/RefreshButton';

export default async function CityPage({
    params,
    searchParams
}: {
    params: Promise<{ id: string }>,
    searchParams: Promise<{ name?: string, region?: string }>
}) {
    const { id } = await params;
    const { name, region } = await searchParams;

    // Ensure ID is decoded (e.g., %2C -> ,)
    const decodedId = decodeURIComponent(id);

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
                <div className="flex items-center gap-2">
                    <RefreshButton />
                    <FavoriteButton city={city} />
                </div>
            </header>

            {/* Hero Section */}
            <section className="flex flex-col items-center justify-center py-10 text-center fade-in-up" style={{ animationDelay: '0.1s' }}>
                <h1 className="text-4xl font-bold mb-2 float-animation">{city.name}</h1>
                <CityDetailClient
                    currentTemp={current.temperature_2m}
                    feelsLike={current.apparent_temperature}
                    high={daily.temperature_2m_max[0]}
                    low={daily.temperature_2m_min[0]}
                    windSpeed={current.wind_speed_10m}
                    humidity={current.relative_humidity_2m}
                    sunrise={new Date(daily.sunrise[0]).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}
                    sunset={new Date(daily.sunset[0]).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}
                    hourlyData={hourlyData}
                    dailyData={dailyData}
                />
                <div className="flex gap-2 mb-4 mt-4">
                    <TrackCityButton city={city} />
                </div>
                <div className="text-xl font-medium opacity-90 mb-1">{condition.text}</div>
            </section>

            {/* Alerts Section */}
            <AlertsList alerts={alerts} />
        </main>
    );
}
