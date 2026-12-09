import type { CoordinateFieldsProps } from '../interfaces';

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
        <div className="d-flex flex-column gap-2">
            <div>
                <label htmlFor="latitude" className="form-label">
                    Latitude:
                </label>
                <input
                    id="latitude"
                    className="form-control"
                    type="number"
                    placeholder="Latitude"
                    step="any"
                    value={coordinates.latitude}
                    onChange={handleLatitudeChange}
                />
                <label htmlFor="longitude" className="form-label">
                    Longitude:
                </label>
                <input
                    id="longitude"
                    className="form-control"
                    type="number"
                    placeholder="Longitude"
                    step="any"
                    value={coordinates.longitude}
                    onChange={handleLongitudeChange}
                />
            </div>
        </div>
    );
};

export default CoordinateFields;
