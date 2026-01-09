'use client';

import { useState, useEffect } from 'react';
import { Location } from '@/lib/types';

export function useFavorites() {
    const [favorites, setFavorites] = useState<Location[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('ontario-weather-favorites');
        if (saved) {
            try {
                setFavorites(JSON.parse(saved));
            } catch (e) {
                console.error('Failed to parse favorites', e);
            }
        }
        setIsLoaded(true);
    }, []);

    const toggleFavorite = (city: Location) => {
        const exists = favorites.find(f => f.id === city.id);
        let newFavorites;

        if (exists) {
            newFavorites = favorites.filter(f => f.id !== city.id);
        } else {
            newFavorites = [...favorites, city];
        }

        setFavorites(newFavorites);
        localStorage.setItem('ontario-weather-favorites', JSON.stringify(newFavorites));
    };

    const isFavorite = (id: string) => {
        return favorites.some(f => f.id === id);
    };

    return { favorites, toggleFavorite, isFavorite, isLoaded };
}
