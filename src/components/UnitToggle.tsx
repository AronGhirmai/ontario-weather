'use client';

import { useUnit } from '@/contexts/UnitContext';

export default function UnitToggle() {
    const { unit, toggleUnit } = useUnit();

    return (
        <button
            onClick={toggleUnit}
            className="px-4 py-2 rounded-full bg-white/10 dark:bg-black/20 backdrop-blur hover:bg-white/20 transition-colors text-sm font-medium"
            aria-label={`Switch to ${unit === 'celsius' ? 'Fahrenheit' : 'Celsius'}`}
        >
            °{unit === 'celsius' ? 'C' : 'F'}
        </button>
    );
}
