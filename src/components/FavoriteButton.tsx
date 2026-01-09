'use client';

import { Location } from '@/lib/types';
import { useFavorites } from '@/hooks/useFavorites';

export default function FavoriteButton({ city }: { city: Location }) {
    const { isFavorite, toggleFavorite, isLoaded } = useFavorites();

    if (!isLoaded) return <div className="w-10 h-10" />; // skeleton placeholder

    const active = isFavorite(city.id);

    return (
        <button
            onClick={() => toggleFavorite(city)}
            className={`p-2 rounded-full backdrop-blur transition-all ${active ? 'bg-yellow-400/20 text-yellow-300' : 'bg-white/10 hover:bg-white/20'}`}
            aria-label={active ? "Remove from favorites" : "Add to favorites"}
        >
            <span className="text-xl">{active ? '★' : '☆'}</span>
        </button>
    );
}
