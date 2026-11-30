import { useState } from 'react';
import type { CSSProperties } from 'react';

import type { NewPlace, AddPlaceFormProps } from '../interfaces';
import CoordinateFields from './CoordinateFields';
import MessageDisplay from './MessageDisplay';

function AddPlaceForm({
    onClose,
    onAddPlace,
    userId,
    coordinates,
    onCoordinatesChange,
    tempMarkerUpdateCount,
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

    const contentStyle: CSSProperties = {
        display: 'flex',
        flexDirection: 'column',
        gap: '15px',
        backgroundColor: 'white',
        padding: '20px',
        boxSizing: 'border-box',
        width: '30%',
        minWidth: '250px',
        height: '100%',
        overflowY: 'auto',
    };

    const inputStyle: CSSProperties = {
        padding: '10px',
        borderRadius: '6px',
        border: '1px solid #ccc',
    };

    const buttonStyle: CSSProperties = {
        padding: '10px',
        borderRadius: '6px',
        cursor: 'pointer',
    };

    return (
        <div style={contentStyle}>
            <h2>Add new place</h2>

            <button type="button" onClick={onClose}>
                Back
            </button>
            <MessageDisplay message={message} />
            <input
                style={inputStyle}
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <CoordinateFields
                coordinates={coordinates}
                onCoordinatesChange={onCoordinatesChange}
                tempMarkerUpdateCount={tempMarkerUpdateCount}
            />
            <button style={buttonStyle} type="button" onClick={handleAddPlace}>
                Add
            </button>
        </div>
    );
}

export default AddPlaceForm;
