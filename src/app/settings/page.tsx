'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useUnit } from '@/contexts/UnitContext';

export default function SettingsPage() {
    const { unit, toggleUnit } = useUnit();
    const [settings, setSettings] = useState({
        notificationsEnabled: false,
        severeWeatherOnly: true,
        quietHoursEnabled: false,
        simulateAlert: false
    });

    useEffect(() => {
        const saved = localStorage.getItem('weatherSettings');
        if (saved) {
            setSettings(JSON.parse(saved));
        }
    }, []);

    const toggleSetting = (key: keyof typeof settings) => {
        const newSettings = { ...settings, [key]: !settings[key] };
        setSettings(newSettings);
        localStorage.setItem('weatherSettings', JSON.stringify(newSettings));

        if (key === 'simulateAlert') {
            document.cookie = `weather_simulation_mode=${newSettings.simulateAlert}; path=/; max-age=31536000`;
        }
    };

    return (
        <main className="min-h-screen p-6 pb-20 bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
            <header className="flex items-center gap-4 mb-8">
                <Link href="/" className="p-2 rounded-full bg-white/50 dark:bg-black/20 hover:bg-black/5 transition-colors">
                    ← Back
                </Link>
                <h1 className="text-2xl font-bold">Settings</h1>
            </header>

            <div className="space-y-6 max-w-md mx-auto">
                <section className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm">
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <span>🌡️</span> Units
                    </h2>

                    <div className="space-y-6">
                        <div
                            onClick={toggleUnit}
                            className="w-full flex items-center justify-between group cursor-pointer text-left select-none"
                            role="button"
                            tabIndex={0}
                        >
                            <div className="pr-4 flex-1">
                                <div className="font-medium">Temperature Unit</div>
                                <div className="text-sm opacity-60">Currently using {unit === 'celsius' ? 'Celsius (°C)' : 'Fahrenheit (°F)'}</div>
                            </div>
                            <div className="text-xl font-bold">
                                {unit === 'celsius' ? '°C' : '°F'}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm">
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <span>🔔</span> Notifications
                    </h2>

                    <div className="space-y-6">
                        <div
                            onClick={() => toggleSetting('notificationsEnabled')}
                            className="w-full flex items-center justify-between group cursor-pointer text-left select-none"
                            role="button"
                            tabIndex={0}
                        >
                            <div className="pr-4 flex-1">
                                <div className="font-medium">Enable Alerts</div>
                                <div className="text-sm opacity-60">Get push notifications for severe weather</div>
                            </div>
                            <div className={`w-12 h-7 rounded-full transition-colors relative flex-shrink-0 border-2 ${settings.notificationsEnabled ? 'bg-blue-500 border-blue-500' : 'bg-slate-300 dark:bg-slate-600 border-transparent'}`}>
                                <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-all ${settings.notificationsEnabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
                            </div>
                        </div>

                        <div
                            onClick={() => toggleSetting('severeWeatherOnly')}
                            className="w-full flex items-center justify-between group cursor-pointer text-left select-none"
                            role="button"
                            tabIndex={0}
                        >
                            <div className="pr-4 flex-1">
                                <div className="font-medium">Severe Only</div>
                                <div className="text-sm opacity-60">Ignore minor advisories</div>
                            </div>
                            <div className={`w-12 h-7 rounded-full transition-colors relative flex-shrink-0 border-2 ${settings.severeWeatherOnly ? 'bg-blue-500 border-blue-500' : 'bg-slate-300 dark:bg-slate-600 border-transparent'}`}>
                                <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-all ${settings.severeWeatherOnly ? 'translate-x-5' : 'translate-x-0.5'}`} />
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-red-500/20">
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-red-500">
                        <span>🧪</span> Developer / Demo
                    </h2>

                    <div
                        onClick={() => toggleSetting('simulateAlert')}
                        className="w-full flex items-center justify-between group cursor-pointer text-left select-none"
                        role="button"
                        tabIndex={0}
                    >
                        <div className="pr-4 flex-1">
                            <div className="font-medium">Simulate Active Alert</div>
                            <div className="text-sm opacity-60">Forcibly show a test alert in Toronto</div>
                        </div>
                        <div className={`w-12 h-7 rounded-full transition-colors relative flex-shrink-0 border-2 ${settings.simulateAlert ? 'bg-red-500 border-red-500' : 'bg-slate-300 dark:bg-slate-600 border-transparent'}`}>
                            <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-all ${settings.simulateAlert ? 'translate-x-5' : 'translate-x-0.5'}`} />
                        </div>
                    </div>
                </section>

                <div className="text-center text-xs opacity-40 mt-10">
                    Ontario Weather App v0.2.0 (Alpha)
                </div>
            </div>
        </main>
    );
}
