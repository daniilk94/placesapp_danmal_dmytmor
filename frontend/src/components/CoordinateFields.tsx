import type { CoordinateFieldsProps } from '../interfaces';
import type { CSSProperties } from 'react';
import { useState } from 'react';

const CoordinateFields = ({
    coordinates,
    onCoordinatesChange,
    tempMarkerUpdateCount,
}: CoordinateFieldsProps) => {
    const [latitude, setLatitude] = useState(String(coordinates.latitude));
    const [longitude, setLongitude] = useState(String(coordinates.longitude));
    const [previousMarkerUpdateCount, setPreviousMarkerUpdateCount] = useState(
        tempMarkerUpdateCount,
    );

    if (previousMarkerUpdateCount !== tempMarkerUpdateCount) {
        setPreviousMarkerUpdateCount(tempMarkerUpdateCount);
        setLatitude(String(coordinates.latitude));
        setLongitude(String(coordinates.longitude));
    }

    const inputStyle: CSSProperties = {
        padding: '10px',
        borderRadius: '6px',
        border: '1px solid #ccc',
    };

    const handleLatitudeChange = (value: string) => {
        setLatitude(value);

        const lat = Number(value);

        if (
            value.trim() !== '' &&
            Number.isFinite(lat) &&
            lat >= -90 &&
            lat <= 90
        ) {
            onCoordinatesChange({
                ...coordinates,
                latitude: lat,
            });
        }
    };

    const handleLongitudeChange = (value: string) => {
        setLongitude(value);

        const long = Number(value);

        if (
            value.trim() !== '' &&
            Number.isFinite(long) &&
            long >= -180 &&
            long <= 180
        ) {
            onCoordinatesChange({
                ...coordinates,
                longitude: long,
            });
        }
    };
    return (
        <div>
            <input
                style={inputStyle}
                type="number"
                placeholder="Latitude"
                step="any"
                value={latitude}
                onChange={(e) => handleLatitudeChange(e.target.value)}
            />

            <input
                style={inputStyle}
                type="number"
                placeholder="Longitude"
                step="any"
                value={longitude}
                onChange={(e) => handleLongitudeChange(e.target.value)}
            />
        </div>
    );
};

export default CoordinateFields;
