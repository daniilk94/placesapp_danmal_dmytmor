import type { NewPlace } from '../interfaces';
import type { Place } from '../../../backend/src/types';

export async function getAllPlaces(): Promise<Place[]> {
    const response = await fetch(
        import.meta.env.VITE_SERVER_URL + '/api/places',
    );

    if (!response.ok) {
        throw new Error('Failed to get places');
    }

    const places: Place[] = await response.json();
    return places;
}

export async function addPlace(place: NewPlace): Promise<Place> {
    const token = localStorage.getItem('token');

    if (!token) {
        throw new Error('You must be logged in');
    }

    const response = await fetch(
        import.meta.env.VITE_SERVER_URL + '/api/places',
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(place),
        },
    );

    if (!response.ok) {
        throw new Error('Failed to add place');
    }

    const data: Place = await response.json();

    return data;
}
