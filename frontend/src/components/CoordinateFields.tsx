import type { CoordinateFieldsProps } from '../interfaces';
import type { CSSProperties } from 'react';

const inputStyle: CSSProperties = {
    padding: '10px',
    borderRadius: '6px',
    border: '1px solid #ccc',
};

const CoordinateFields = ({
    coordinates,
    onCoordinatesChange,
}: CoordinateFieldsProps) => {
    const handleLatitudeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const lat = Number(e.target.value);
        if (
            e.target.value.trim() !== '' &&
            Number.isFinite(lat) &&
            lat >= -90 &&
            lat <= 90
        ) {
            onCoordinatesChange({
                ...coordinates,
                latitude: parseFloat(lat.toFixed(4)),
            });
        }
    };

    const handleLongitudeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const long = Number(e.target.value);

        if (
            e.target.value.trim() !== '' &&
            Number.isFinite(long) &&
            long >= -180 &&
            long <= 180
        ) {
            onCoordinatesChange({
                ...coordinates,
                longitude: parseFloat(long.toFixed(4)),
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
                value={coordinates.latitude}
                onChange={handleLatitudeChange}
            />

            <input
                style={inputStyle}
                type="number"
                placeholder="Longitude"
                step="any"
                value={coordinates.longitude}
                onChange={handleLongitudeChange}
            />
        </div>
    );
};

export default CoordinateFields;
