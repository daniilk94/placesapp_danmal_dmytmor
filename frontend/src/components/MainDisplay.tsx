
import { useState } from 'react';

import type { ViewMode, AuthMode, Coordinates } from '../interfaces';

import { useAuth } from '../utils/useAuth';
import { usePlaces } from '../utils/usePlaces';
import { usePlaceSearch } from '../utils/usePlaceSearch';

import MapComponent from './MapComponent';
import ListOfPlaces from './ListOfPlaces';
import AddPlaceForm from './AddPlaceForm';
import AuthWindow from './AuthWindow';
import AppHeader from './AppHeader';
import PlaceSearch from './SearchPlace';

const INITIAL_COORDINATES: Coordinates = {
    latitude: 62.59,
    longitude: 29.77,
};

const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    height: '95dvh',
};

const contentStyle: React.CSSProperties = {
    display: 'flex',
    flex: 1,
    minHeight: 0,
};

const mapContainerStyle: React.CSSProperties = {
    position: 'relative',
    flex: 1,
    minWidth: 0,
};

const MainDisplay = () => {
    const {
        isAuthenticated,
        setIsAuthenticated,
        logout,
        userId,
        setUserId,
    } = useAuth();

    const { places, handleAddPlace } = usePlaces();

    const search = usePlaceSearch(places);

    const [viewMode, setViewMode] = useState<ViewMode>('list');
    const [authMode, setAuthMode] = useState<AuthMode>(null);


    const [coordinates, setCoordinates] =
        useState<Coordinates>(INITIAL_COORDINATES);

    const [tempMarkerUpdateCount, setTempMarkerUpdateCount] =
        useState(0);

    const handleOpenAddPlace = () => {
        setCoordinates(INITIAL_COORDINATES);
        setViewMode('addPlace');
        setTempMarkerUpdateCount(0);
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
                                previous => previous + 1
                            )
                        }
                        searchCoordinates={search.searchCoordinates}
                        selectedPlaceId={search.selectedPlaceId}
                    />

                    <AppHeader
                        isAuthenticated={isAuthenticated}
                        onAddPlace={handleOpenAddPlace}
                        onOpenAuth={setAuthMode}
                        onLogout={logout}
                    />

                    <PlaceSearch
                        searchQuery={search.searchQuery}
                        searchResults={search.searchResults}
                        isSearchOpen={search.isSearchOpen}
                        onSearchChange={search.handleSearchChange}
                        onSearch={search.handleSearch}
                        onSelectPlace={search.handleSelectPlace}
                    />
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

