import { Marker, useMap } from 'react-leaflet';
import { useEffect } from 'react';
import type { TemporaryMarkerProps } from '../interfaces';
import type { Marker as LeafletMarker, LeafletEvent } from 'leaflet';

const TemporaryMarker = ({
    coordinates,
    onCoordinatesChange,
    setIcon,
}: TemporaryMarkerProps) => {
    const map = useMap();

    useEffect(() => {
        map.setView([coordinates.latitude, coordinates.longitude]);
    }, [map, coordinates]);

    const handleDragEnd = (event: LeafletEvent) => {
        const marker = event.target as LeafletMarker;
        const position = marker.getLatLng();

        onCoordinatesChange({
            latitude: parseFloat(position.lat.toFixed(4)),
            longitude: parseFloat(position.lng.toFixed(4)),
        });
    };

    return (
        <Marker
            position={[coordinates.latitude, coordinates.longitude]}
            draggable={true}
            eventHandlers={{
                dragend: handleDragEnd,
            }}
            icon={setIcon}
        />
    );
};

export default TemporaryMarker;
