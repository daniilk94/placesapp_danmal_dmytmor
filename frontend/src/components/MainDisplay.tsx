import type { NewPlace } from '../interfaces';
import type { CSSProperties } from 'react';
import type { Place } from '../../../backend/src/types';

import ListOfPlaces from './ListOfPlaces';
import MapComponent from './MapComponent';
import { useAuth } from '../utils/useAuth';
import { useState, useEffect } from 'react';
import AuthWindow from './AuthWindow';
import AddPlaceWindow from './AddPlaceWindow';
import { addPlace, getAllPlaces } from '../services/placeService';

const MainDisplay = () => {
    const { isAuthenticated, setIsAuthenticated, logout, userId, setUserId } =
        useAuth();
    const [isAddPlaceOpen, setIsAddPlaceOpen] = useState(false);
    
    type authMode = 'Log In' | 'Sign Up' | null;

    const [authMode, setAuthMode] = useState<authMode>(null);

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

            setPlaces((previousPlaces) => [...previousPlaces, addedPlace]);
            alert('Place added successfully!');

            setIsAddPlaceOpen(false);
        } catch (error) {
            console.error(error);
            alert('Failed to add place');
        }
    };

    const containerStyle: CSSProperties = {
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '95dvh',
    };

    const headerStyle: CSSProperties = {
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        padding: '12px 24px',
        gap: '10px',
    };

    const contentStyle: CSSProperties = {
        display: 'flex',
        flex: 1,
        minHeight: 0,
    };

    const buttonStyle: CSSProperties = {
        padding: '5px',
        width: '100px',
        border: '2px solid #333',
        borderRadius: '15px',
        cursor: 'pointer',
    };

    return (
        <div style={containerStyle}>
            <header style={headerStyle}>
                {isAuthenticated ? (
                    <>
                        <button
                            style={buttonStyle}
                            onClick={() => setIsAddPlaceOpen(true)}
                        >
                            Add Place
                        </button>
                        <button style={buttonStyle}>Profile</button>
                        <button style={buttonStyle} onClick={logout}>
                            Log Out
                        </button>
                    </>
                ) : (
                    <>
                        <button
                            style={buttonStyle}
                            onClick={() => setAuthMode('Log In')}
                        >
                            Log In
                        </button>

                        <button
                            style={buttonStyle}
                            onClick={() => setAuthMode('Sign Up')}
                        >
                            Sign Up
                        </button>
                    </>
                )}
            </header>

            <div style={contentStyle}>
                <MapComponent places={places} />
                <ListOfPlaces places={places} />
            </div>

            {authMode !== null && (
                <AuthWindow
                    initialMode={authMode}
                    onClose={() => setAuthMode(null)}
                    setIsAuthenticated={setIsAuthenticated}
                    setUserId={setUserId}
                />
            )}

            {isAddPlaceOpen && (
                <AddPlaceWindow
                    onClose={() => setIsAddPlaceOpen(false)}
                    onAddPlace={handleAddPlace}
                    userId={userId}
                />
            )}
        </div>
    );
};

export default MainDisplay;
