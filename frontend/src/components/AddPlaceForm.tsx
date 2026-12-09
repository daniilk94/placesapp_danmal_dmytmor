import { useState } from 'react';

import type { NewPlace, AddPlaceFormProps } from '../interfaces';
import CoordinateFields from './CoordinateFields';
import MessageDisplay from './MessageDisplay';

function AddPlaceForm({
    onClose,
    onAddPlace,
    userId,
    coordinates,
    onCoordinatesChange,
}: AddPlaceFormProps) {
    const [name, setName] = useState('');
    const [message, setMessage] = useState<{
        text: string;
        type: 'success' | 'error';
    } | null>(null);

    const handleAddPlace = async () => {
        if (userId === null) {
            setMessage({
                text: 'Please log in again',
                type: 'error',
            });
            return;
        }

        const lat = coordinates.latitude;
        const long = coordinates.longitude;

        if (!name.trim()) {
            setMessage({
                text: 'Please enter a name',
                type: 'error',
            });
            return;
        }

        if (lat < -90 || lat > 90) {
            setMessage({
                text: 'Latitude must be between -90 and 90',
                type: 'error',
            });
            return;
        }

        if (long < -180 || long > 180) {
            setMessage({
                text: 'Longitude must be between -180 and 180',
                type: 'error',
            });
            return;
        }

        const newPlace: NewPlace = {
            UserID: userId,
            Name: name.trim(),
            Latitude: lat,
            Longitude: long,
        };

        try {
            await onAddPlace(newPlace);
            setName('');
            setMessage({
                text: 'Place added successfully',
                type: 'success',
            });
        } catch (error) {
            setMessage({
                text: 'Failed to add place. Please try again',
                type: 'error',
            });
            console.error(error);
        }
    };

    return (
        <div className="d-flex flex-column gap-3 bg-white p-3 w-100 h-100 overflow-auto">
            <h2>Add new place</h2>

            <button
                className="btn btn-outline-secondary"
                type="button"
                onClick={onClose}
            >
                Back
            </button>
            <MessageDisplay message={message} />
            <input
                className="form-control"
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <CoordinateFields
                coordinates={coordinates}
                onCoordinatesChange={onCoordinatesChange}
            />
            <button
                className="btn btn-success"
                type="button"
                onClick={handleAddPlace}
            >
                Add
            </button>
        </div>
    );
}

export default AddPlaceForm;
