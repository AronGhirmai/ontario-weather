'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type TemperatureUnit = 'celsius' | 'fahrenheit';

interface UnitContextType {
    unit: TemperatureUnit;
    toggleUnit: () => void;
    convertTemp: (celsius: number) => number;
    formatTemp: (celsius: number) => string;
}

const UnitContext = createContext<UnitContextType | undefined>(undefined);

export function UnitProvider({ children }: { children: ReactNode }) {
    const [unit, setUnit] = useState<TemperatureUnit>('celsius');

    useEffect(() => {
        const saved = localStorage.getItem('temperatureUnit') as TemperatureUnit;
        if (saved === 'celsius' || saved === 'fahrenheit') {
            setUnit(saved);
        }
    }, []);

    const toggleUnit = () => {
        const newUnit = unit === 'celsius' ? 'fahrenheit' : 'celsius';
        setUnit(newUnit);
        localStorage.setItem('temperatureUnit', newUnit);
    };

    const convertTemp = (celsius: number): number => {
        if (unit === 'fahrenheit') {
            return Math.round((celsius * 9/5) + 32);
        }
        return Math.round(celsius);
    };

    const formatTemp = (celsius: number): string => {
        const temp = convertTemp(celsius);
        return `${temp}°${unit === 'celsius' ? 'C' : 'F'}`;
    };

    return (
        <UnitContext.Provider value={{ unit, toggleUnit, convertTemp, formatTemp }}>
            {children}
        </UnitContext.Provider>
    );
}

export function useUnit() {
    const context = useContext(UnitContext);
    if (context === undefined) {
        throw new Error('useUnit must be used within a UnitProvider');
    }
    return context;
}
