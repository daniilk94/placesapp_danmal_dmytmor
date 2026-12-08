import type { PlacesProps } from '../interfaces.ts';
import type { CSSProperties } from 'react';

import { useState } from 'react';
import MarkerScaler from './MarkerScaler';
import MapController from './MapController.tsx';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import TemporaryMarker from './TemporaryMarker.tsx';

const createMarkerIcon = (zoom: number, selected: boolean) => {
    const size = Math.max(12, Math.min(40, zoom * 2));

    const color = selected ? '#ff3333' : '#3388ff';

    return L.divIcon({
        className: '',
        html: `
            <div style="
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                border: 3px solid white;
                border-radius: 50% 50% 50% 0;
                transform: rotate(-45deg);
                box-shadow: 0 2px 5px rgba(0,0,0,0.4);
            "></div>
        `,
        iconSize: [size + 6, size + 6],
        iconAnchor: [(size + 6) / 2, size + 6],
    });
};

const Map = ({
    places,
    isSelectingLocation,
    coordinates,
    onCoordinatesChange,
    searchCoordinates,
    selectedPlaceId,
}: PlacesProps) => {
    const mapStyle: CSSProperties = {
        flex: 1,
        height: '100%',
    };

    const [zoom, setZoom] = useState(13);
    return (
        <MapContainer style={mapStyle} center={[62.59, 29.77]} zoom={13}>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <MarkerScaler onZoomChange={setZoom} />
            <MapController coordinates={searchCoordinates} />

            {!isSelectingLocation &&
                places.map((p) => (
                    <Marker
                        key={p.ID}
                        position={[p.Latitude, p.Longitude]}
                        icon={createMarkerIcon(zoom, p.ID === selectedPlaceId)}
                    >
                        <Popup>
                            {p.Name}
                            <br />({p.Latitude.toFixed(4)},{' '}
                            {p.Longitude.toFixed(4)})
                        </Popup>
                    </Marker>
                ))}

            {isSelectingLocation && (
                <TemporaryMarker
                    coordinates={coordinates}
                    onCoordinatesChange={onCoordinatesChange}
                    setIcon={createMarkerIcon(zoom, true)}
                />
            )}
        </MapContainer>
    );
};

export default Map;
