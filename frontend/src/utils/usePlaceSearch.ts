import { useState } from 'react';
import type { Place } from '../../../backend/src/types';
import { searchPlaces } from '../services/searchService';

export const usePlaceSearch = (places: Place[]) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<Place[]>([]);
    const [searchCoordinates, setSearchCoordinates] =
        useState<{ latitude: number; longitude: number } | null>(null);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [selectedPlaceId, setSelectedPlaceId] =
        useState<number | null>(null);

    const handleSearchChange = (value: string) => {
        setSearchQuery(value);
        setIsSearchOpen(true);
        setSearchResults(searchPlaces(places, value));
    };

    const handleSearch = () => {
        setSearchResults(searchPlaces(places, searchQuery));
    };

    const handleSelectPlace = (place: Place) => {
        setSearchCoordinates({
            latitude: place.Latitude,
            longitude: place.Longitude,
        });

        setSelectedPlaceId(place.ID ?? null);
        setSearchResults([]);
        setSearchQuery(place.Name);
        setIsSearchOpen(false);
    };

    return {
        searchQuery,
        searchResults,
        searchCoordinates,
        isSearchOpen,
        selectedPlaceId,
        handleSearchChange,
        handleSearch,
        handleSelectPlace,
        setIsSearchOpen,
    };
};
