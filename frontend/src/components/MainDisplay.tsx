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

const MainDisplay = () => {
    const { isAuthenticated, setIsAuthenticated, logout, userId, setUserId } =
        useAuth();

    const { places, handleAddPlace } = usePlaces();

    const search = usePlaceSearch(places);

    const [viewMode, setViewMode] = useState<ViewMode>('list');
    const [authMode, setAuthMode] = useState<AuthMode>(null);

    const [coordinates, setCoordinates] =
        useState<Coordinates>(INITIAL_COORDINATES);

    const handleOpenAddPlace = () => {
        setCoordinates(INITIAL_COORDINATES);
        setViewMode('addPlace');
    };

    return (
        <div className="container-fluid vh-100 d-flex flex-column p-0 overflow-hidden">
            <div className="row g-0 flex-grow-1 flex-column flex-md-row flex-nowrap overflow-hidden">
                <div className="col col-md-8 overflow-hidden">
                    <div className="w-100 h-100 position-relative">
                        <MapComponent
                            places={places}
                            isSelectingLocation={viewMode === 'addPlace'}
                            coordinates={coordinates}
                            onCoordinatesChange={setCoordinates}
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
                </div>
                <div className="col col-md-4 overflow-auto">
                    {viewMode === 'list' ? (
                        <ListOfPlaces
                            places={places}
                            onSelectPlace={search.handleSelectPlace}
                        />
                    ) : (
                        <AddPlaceForm
                            onClose={() => setViewMode('list')}
                            onAddPlace={handleAddPlace}
                            userId={userId}
                            coordinates={coordinates}
                            onCoordinatesChange={setCoordinates}
                        />
                    )}
                </div>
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
