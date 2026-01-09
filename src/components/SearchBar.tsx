'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { searchCities } from '@/lib/geocoding';
import { Location } from '@/lib/types';

export default function SearchBar() {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<Location[]>([]);
    const [isOpen, setIsOpen] = useState(false);
    const router = useRouter();
    const wrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const delayDebounceFn = setTimeout(async () => {
            console.log('Debounce triggered for:', query);
            if (query.length >= 2) {
                console.log('Fetching cities...');
                const cities = await searchCities(query);
                console.log('Cities found:', cities);
                setResults(cities);
                setIsOpen(true);
            } else {
                setResults([]);
                setIsOpen(false);
            }
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [query]);

    // Close when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [wrapperRef]);

    const handleSelect = (city: Location) => {
        setQuery('');
        setIsOpen(false);
        // In a real app we might add to favorites here or navigate
        // For now we navigate to the view, but since our [id] page relies on ONTARIO_CITIES lookup,
        // we need a strategy for dynamic cities. 
        // The current [id] page implementation only supports the seed list.
        // I need to update [id] page to support arbitrary lat/lon or pass data via query params, 
        // OR persist the new city to a store that the page can read.
        // 
        // EASIEST MVP FIX: Navigate to /city/lat,lon pairs or update the ID strategy.
        // BUT checking the code: [id] looks up in ONTARIO_CITIES.
        // I should probably update the dynamic page to accept lat-lon in the ID or query string.

        // For this step I will just navigate and I'll need to fix the page handler next.
        router.push(`/city/${city.lat},${city.lon}?name=${encodeURIComponent(city.name)}&region=${encodeURIComponent(city.region)}`);
    };

    return (
        <div ref={wrapperRef} className="relative group w-full">
            <div className="absolute inset-0 bg-blue-500/30 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            <input
                type="search"
                id="city-search"
                aria-label="Search for a city"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search city..."
                className="w-full h-14 pl-6 pr-4 rounded-full bg-white/90 dark:bg-black/80 backdrop-blur shadow-2xl border border-gray-200 dark:border-gray-700 outline-none focus:ring-2 ring-blue-500/50 text-black dark:text-white"
            />

            {isOpen && results.length > 0 && (
                <div className="absolute bottom-full mb-2 left-0 right-0 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden max-h-60 overflow-y-auto mb-2 z-50">
                    {results.map((city) => (
                        <button
                            key={city.id}
                            onClick={() => handleSelect(city)}
                            className="w-full text-left p-4 hover:bg-blue-50 dark:hover:bg-blue-900/20 border-b border-gray-100 dark:border-gray-800 last:border-0"
                        >
                            <div className="font-bold text-gray-900 dark:text-gray-100">{city.name}</div>
                            <div className="text-xs text-gray-500">{city.region}</div>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
