import type { CSSProperties } from 'react';
import type { Place } from '../../../backend/src/types';
import type { AuthMode, ViewMode, NewPlace, Coordinates } from '../interfaces';

import ListOfPlaces from './ListOfPlaces';
import MapComponent from './MapComponent';
import { useAuth } from '../utils/useAuth';
import { useState, useEffect } from 'react';
import AuthWindow from './AuthWindow';
import AddPlaceForm from './AddPlaceForm';
import { addPlace, getAllPlaces } from '../services/placeService';

const INITIAL_COORDINATES: Coordinates = {
    latitude: 62.59,
    longitude: 29.77,
};

const MainDisplay = () => {
    const { isAuthenticated, setIsAuthenticated, logout, userId, setUserId } =
        useAuth();

    const [viewMode, setViewMode] = useState<ViewMode>('list');
    const [authMode, setAuthMode] = useState<AuthMode>(null);
    const [places, setPlaces] = useState<Place[]>([]);
    const [coordinates, setCoordinates] =
        useState<Coordinates>(INITIAL_COORDINATES);
    const [tempMarkerUpdateCount, setTempMarkerUpdateCount] = useState(0);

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

    const handleOpenAddPlace = () => {
        setCoordinates(INITIAL_COORDINATES);
        setViewMode('addPlace');
        setTempMarkerUpdateCount(0);
    };

    const handleAddPlace = async (place: NewPlace) => {
        try {
            const addedPlace = await addPlace(place);

            setPlaces((previousPlaces) => [...previousPlaces, addedPlace]);
        } catch (error) {
            console.error(error);
            throw error;
        }
    };

    const containerStyle: CSSProperties = {
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '95dvh',
    };

    const headerStyle: CSSProperties = {
        position: 'absolute',
        top: '10px',
        right: '10px',
        zIndex: 1000,

        display: 'flex',
        alignItems: 'center',
        gap: '5px',

        background: 'transparent'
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

    const mapContainerStyle: CSSProperties = {
    position: 'relative',
    flex: 1,
    minWidth: 0,
    };



    return (
        <div style={containerStyle}>
            <div style={contentStyle}>
                <div style={mapContainerStyle}>
                    <MapComponent
                        places={places}
                        isSelectingLocation={viewMode === 'addPlace'}
                        coordinates={coordinates}
                        onCoordinatesChange={setCoordinates}
                        onMarkerDrag={() =>
                            setTempMarkerUpdateCount(
                                (previousCount) => previousCount + 1,
                            )
                        }
                    />

                    <header style={headerStyle}>
                        {isAuthenticated ? (
                            <>
                                <button
                                    style={buttonStyle}
                                    onClick={handleOpenAddPlace}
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
                </div>

                {viewMode === 'list' ? (
                    <ListOfPlaces places={places} />
                ) : (
                    <AddPlaceForm
                        onClose={() => setViewMode('list')}
                        onAddPlace={handleAddPlace}
                        userId={userId}
                        coordinates={coordinates}
                        onCoordinatesChange={setCoordinates}
                        tempMarkerUpdateCount={tempMarkerUpdateCount}
                    />
                )}
            </div>

            {authMode !== null && (
                <AuthWindow
                    initialMode={authMode}
                    onClose={() => setAuthMode(null)}
                    setIsAuthenticated={setIsAuthenticated}
                    setUserId={setUserId}
                />
            )}
        </div>
    );
};

export default MainDisplay;
