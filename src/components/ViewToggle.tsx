'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export default function ViewToggle() {
    const searchParams = useSearchParams();
    const currentView = searchParams.get('view') || 'list';

    return (
        <nav role="tablist" aria-label="View mode" className="flex bg-white/20 backdrop-blur-md rounded-full p-1 border border-white/10 dark:border-white/5 shadow-inner">
            <Link
                href="/?view=list"
                role="tab"
                aria-selected={currentView === 'list'}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${currentView === 'list'
                    ? 'bg-white text-blue-600 shadow-sm dark:bg-slate-800 dark:text-blue-400'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
            >
                List
            </Link>
            <Link
                href="/?view=map"
                role="tab"
                aria-selected={currentView === 'map'}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${currentView === 'map'
                    ? 'bg-white text-blue-600 shadow-sm dark:bg-slate-800 dark:text-blue-400'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
            >
                Map
            </Link>
        </nav>
    );
}
