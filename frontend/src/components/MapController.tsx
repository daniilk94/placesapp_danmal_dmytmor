import { useMap } from 'react-leaflet';
import { useEffect } from 'react';

interface MapControllerProps {
    coordinates: {
        latitude: number;
        longitude: number;
    } | null;
}

const MapController = ({ coordinates }: MapControllerProps) => {
    const map = useMap();

    useEffect(() => {
        if (!coordinates) return;

        map.flyTo(
            [coordinates.latitude, coordinates.longitude],
            16,
            {
                duration: 1.5,
            }
        );
    }, [coordinates, map]);

    return null;
};

export default MapController;