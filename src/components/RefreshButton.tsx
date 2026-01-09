'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function RefreshButton() {
    const router = useRouter();
    const [isRefreshing, setIsRefreshing] = useState(false);

    const handleRefresh = async () => {
        setIsRefreshing(true);
        router.refresh();
        // Small delay to show the refresh animation
        setTimeout(() => setIsRefreshing(false), 500);
    };

    return (
        <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="p-2 rounded-full bg-white/10 backdrop-blur hover:bg-white/20 transition-colors disabled:opacity-50"
            aria-label="Refresh weather data"
            title="Refresh weather data"
        >
            <span className={`text-xl ${isRefreshing ? 'animate-spin' : ''}`}>
                🔄
            </span>
        </button>
    );
}
