
import { useState, useEffect } from 'react';
import type { Place } from '../../../backend/src/types';
import type { NewPlace } from '../interfaces';
import { addPlace, getAllPlaces } from '../services/placeService';

export const usePlaces = () => {
    const [places, setPlaces] = useState<Place[]>([]);

    useEffect(() => {
        const fetchPlaces = async () => {
            try {
                const fetchedPlaces = await getAllPlaces();
                setPlaces(fetchedPlaces);
            } catch (error) {
                console.error(error);
            }
        };

        fetchPlaces();
    }, []);

    const handleAddPlace = async (place: NewPlace) => {
        try {
            const addedPlace = await addPlace(place);
            setPlaces(previous => [...previous, addedPlace]);
        } catch (error) {
            console.error(error);
            throw error;
        }
    };

    return {
        places,
        handleAddPlace,
    };
};
