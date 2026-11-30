import type { Place } from '../../../backend/src/types';

export function searchPlaces(
    places: Place[],
    query: string
): Place[] {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
        return [];
    }

    return places.filter((place) =>
        place.Name.toLowerCase().includes(normalizedQuery)
    );
}

