'use client';

import { Location } from '@/lib/types';
import { trackCity, untrackCity, getTrackedCities } from '@/app/actions';
import { useTransition, useState, useEffect } from 'react';

export default function TrackCityButton({ city }: { city: Location }) {
    const [isPending, startTransition] = useTransition();
    const [isTracked, setIsTracked] = useState(false);

    useEffect(() => {
        getTrackedCities().then(cities => {
            setIsTracked(cities.some(c => c.id === city.id));
        });
    }, [city.id]);

    const handleToggle = () => {
        startTransition(async () => {
            if (isTracked) {
                await untrackCity(city.id);
                setIsTracked(false);
            } else {
                await trackCity(city);
                setIsTracked(true);
            }
        });
    };

    return (
        <button
            onClick={handleToggle}
            disabled={isPending}
            className={`
                px-4 py-2 rounded-full font-medium text-sm border transition-all
                ${isTracked
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                    : 'bg-white/10 hover:bg-white/20 border-white/10'}
            `}
        >
            {isPending ? '...' : isTracked ? 'Added to Map ✓' : '+ Add to Map'}
        </button>
    );
}
