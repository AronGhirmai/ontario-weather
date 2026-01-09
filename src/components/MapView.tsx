'use client';

import dynamic from 'next/dynamic';
import { CityWeather } from '@/lib/types';

interface MapViewProps {
    cities: CityWeather[];
}

const LeafletMap = dynamic(() => import('./LeafletMap'), {
    ssr: false,
    loading: () => (
        <div className="h-[600px] w-full rounded-3xl bg-slate-200 dark:bg-slate-800 animate-pulse flex items-center justify-center text-slate-400">
            Loading Map...
        </div>
    )
});

export default function MapView({ cities }: MapViewProps) {
    return <LeafletMap cities={cities} />;
}
