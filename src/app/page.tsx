import { ONTARIO_CITIES, getForecast, getWeatherCondition } from '@/lib/weather-service';
import { getTrackedCities } from '@/app/actions';
import { getAlerts } from '@/lib/weather-service-server';
import { CityWeather } from '@/lib/types';
import Link from 'next/link';
import SearchBar from '@/components/SearchBar';
import FavoritesSection from '@/components/FavoritesSection';
import AlertBadge from '@/components/AlertBadge';
import ViewToggle from '@/components/ViewToggle';
import MapView from '@/components/MapView';

interface PageProps {
  searchParams: Promise<{ view?: string }>;
}

// This is a Server Component
export default async function Home(props: PageProps) {
  const searchParams = await props.searchParams;
  const view = searchParams.view || 'list';

  // Get tracked cities from cookies
  const trackedCities = await getTrackedCities();

  // Merge default cities with tracked cities, removing duplicates by ID
  const allCitiesMap = new Map();

  ONTARIO_CITIES.forEach(city => allCitiesMap.set(city.id, city));
  trackedCities.forEach(city => allCitiesMap.set(city.id, city));

  const uniqueCities = Array.from(allCitiesMap.values());

  const citiesWithWeather: CityWeather[] = await Promise.all(
    uniqueCities.map(async (city) => {
      try {
        const data = await getForecast(city.lat, city.lon);
        const current = data.current;
        const daily = data.daily;
        const condition = getWeatherCondition(current.weather_code);

        // Fetch alerts count
        const alerts = await getAlerts(city.lat, city.lon);

        return {
          ...city,
          weather: {
            temp: Math.round(current.temperature_2m),
            condition: condition.text,
            theme: condition.theme,
            high: Math.round(daily.temperature_2m_max[0]),
            low: Math.round(daily.temperature_2m_min[0]),
            precip: daily.precipitation_probability_max[0],
            alertsCount: alerts.length
          },
          error: false
        };
      } catch (e) {
        console.error(`Failed to load weather for ${city.name}`, e);
        return { ...city, error: true };
      }
    })
  );

  return (
    <main className="min-h-screen p-4 pb-20 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-900 dark:to-slate-800">
      <header className="mb-6 flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Ontario Weather</h1>
        <div className="flex items-center gap-3">
          <ViewToggle />
          {/* Settings button */}
          <Link href="/settings" className="p-2 rounded-full bg-white/10 backdrop-blur hover:bg-white/20 transition-colors" aria-label="Settings">
            <span className="text-xl">⚙️</span>
          </Link>
        </div>
      </header>

      {view === 'map' ? (
        <div className="w-full fade-in-up">
          <MapView cities={citiesWithWeather} />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 stagger-children">
          <div className="col-span-full" style={{ opacity: 1, animation: 'none' }}>
            <FavoritesSection />
            <h2 className="text-xl font-bold mb-4 mt-2 px-2">Ontario Overview</h2>
          </div>
          {citiesWithWeather.map((city, index) => (
            <Link
              key={city.id}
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
                        {city.weather?.temp}°
                      </div>
                    </div>

                    <div className="flex justify-between items-end opacity-90 text-sm font-medium mt-auto">
                      <div className="flex gap-3">
                        <span>H:{city.weather?.high}°</span>
                        <span>L:{city.weather?.low}°</span>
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
          ))}
        </div>
      )}

      {/* Search Bar - Fixed at bottom for mobile reachability */}
      <div className="fixed bottom-6 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:w-96 z-50 transition-all">
        <SearchBar />
      </div>
    </main>
  );
}
