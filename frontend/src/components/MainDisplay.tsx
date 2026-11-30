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
import { searchPlaces } from '../services/searchService';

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

    const [searchQuery, setSearchQuery] = useState("");
    const [searchResults, setSearchResults] = useState<Place[]>([]);
    const [searchCoordinates, setSearchCoordinates] = useState<{
        latitude: number;
        longitude: number;
    } | null>(null);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [selectedPlaceId, setSelectedPlaceId] = useState<number | null>(null);
    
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

    const handleSearch = () => {
        const results = searchPlaces(places, searchQuery);

        setSearchResults(results);
    };

    const handleSelectPlace = (place: Place) => {
        setSearchCoordinates({
            latitude: place.Latitude,
            longitude: place.Longitude,
        });

        setSelectedPlaceId(place.ID ?? null);

        setSearchResults([]);
        setSearchQuery(place.Name);
        setIsSearchOpen(false);
    };

    const containerStyle: CSSProperties = {
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '95dvh',
    };

    const headerStyle: CSSProperties = {
        position: 'absolute',
        top: '20px',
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

    const searchContainerStyle: CSSProperties = {
        display: 'flex',
        gap: '6px',
        padding: '6px',
        width: '100%',
        boxSizing: 'border-box',
        background: 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(6px)',
        borderRadius: '10px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
    };

    const searchInputStyle: CSSProperties = {
        flex: 1,
        minWidth: 0,
        padding: '8px',
        border: 'none',
        outline: 'none',
        background: 'transparent',
    };

    const searchButtonStyle: CSSProperties = {
        padding: '8px 12px',
        border: 'none',
        borderRadius: '7px',
        cursor: 'pointer',
    };

    const searchResultsStyle: CSSProperties = {
        width: '100%',
        marginTop: '6px',
        maxHeight: '250px',
        overflowY: 'auto',
        background: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
    };

    const searchResultItemStyle: CSSProperties = {
        padding: '10px',
        cursor: 'pointer',
        borderBottom: '1px solid #eee',
    };

    const searchWrapperStyle: CSSProperties = {
        position: 'absolute',
        top: '12px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'min(400px, calc(100% - 24px))',
        zIndex: 1001,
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
                        searchCoordinates={searchCoordinates}
                        selectedPlaceId={selectedPlaceId}
                        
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

                    <div style={searchWrapperStyle}>
                        <div style={searchContainerStyle}>
                            <input
                                type="text"
                                placeholder="Search places..."
                                value={searchQuery}
                                onChange={(e) => {
                                    const value = e.target.value;

                                    setSearchQuery(value);
                                    setIsSearchOpen(true);
                                    setSearchResults(searchPlaces(places, value));
                                }}
                                style={searchInputStyle}
                            />

                            <button
                                style={searchButtonStyle}
                                onClick={handleSearch}
                            >
                                Search
                            </button>
                        </div>

                        {isSearchOpen && searchQuery.trim() !== "" && (
                            <div style={searchResultsStyle}>
                                {searchResults.length > 0 ? (
                                    searchResults.map((place) => (
                                        <div
                                            key={place.ID}
                                            style={searchResultItemStyle}
                                            onClick={() => handleSelectPlace(place)}
                                        >
                                            {place.Name}
                                        </div>
                                    ))
                                ) : (
                                    <div style={searchResultItemStyle}>
                                        No places found
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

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
