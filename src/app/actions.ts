'use server';

import { cookies } from 'next/headers';
import { Location } from '@/lib/types';
import { revalidatePath } from 'next/cache';

const COOKIE_NAME = 'tracked_cities';

export async function trackCity(city: Location) {
    const cookieStore = await cookies();
    const currentCookies = cookieStore.get(COOKIE_NAME)?.value;
    let trackedCities: Location[] = [];

    if (currentCookies) {
        try {
            trackedCities = JSON.parse(currentCookies);
        } catch (e) {
            console.error('Failed to parse tracked cities cookie', e);
        }
    }

    // Check if already tracked
    if (!trackedCities.some(c => c.id === city.id)) {
        trackedCities.push(city);
        cookieStore.set(COOKIE_NAME, JSON.stringify(trackedCities), {
            expires: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year
            path: '/',
        });
        revalidatePath('/');
    }
}

export async function untrackCity(cityId: string) {
    const cookieStore = await cookies();
    const currentCookies = cookieStore.get(COOKIE_NAME)?.value;

    if (currentCookies) {
        let trackedCities: Location[] = [];
        try {
            trackedCities = JSON.parse(currentCookies);
        } catch (e) {
            console.error('Failed to parse tracked cities cookie', e);
            return;
        }

        const filtered = trackedCities.filter(c => c.id !== cityId);
        cookieStore.set(COOKIE_NAME, JSON.stringify(filtered), {
            expires: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year
            path: '/',
        });
        revalidatePath('/');
    }
}

export async function getTrackedCities(): Promise<Location[]> {
    const cookieStore = await cookies();
    const currentCookies = cookieStore.get(COOKIE_NAME)?.value;

    if (!currentCookies) return [];

    try {
        return JSON.parse(currentCookies);
    } catch (e) {
        console.error('Failed to parse tracked cities cookie', e);
        return [];
    }
}
