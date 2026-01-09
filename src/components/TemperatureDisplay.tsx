'use client';

import { useUnit } from '@/contexts/UnitContext';

interface TemperatureDisplayProps {
    celsius: number;
    className?: string;
    showUnit?: boolean;
}

export default function TemperatureDisplay({ celsius, className = '', showUnit = true }: TemperatureDisplayProps) {
    const { convertTemp, unit } = useUnit();
    const temp = convertTemp(celsius);
    const unitSymbol = unit === 'celsius' ? 'C' : 'F';

    return (
        <span className={className}>
            {temp}°{showUnit ? unitSymbol : ''}
        </span>
    );
}
