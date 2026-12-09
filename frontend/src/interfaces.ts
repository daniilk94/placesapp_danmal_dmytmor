import type { Place } from '../../backend/src/types';
import L from 'leaflet';

export interface Coordinates {
    latitude: number;
    longitude: number;
}

export interface CoordinateFieldsProps {
    coordinates: Coordinates;
    onCoordinatesChange: (coordinates: Coordinates) => void;
}

export type ListElementProps = {
    place: Place;
    onSelect: (place: Place) => void;
    isSelected: boolean;
};

export type ListOfPlacesProps = {
    places: Place[];
    onSelectPlace: (place: Place) => void;
    selectedPlaceId: number | null;
};

export type PlacesProps = {
    places: Place[];
    isSelectingLocation: boolean;
    coordinates: Coordinates;
    onCoordinatesChange: (coordinates: Coordinates) => void;
    searchCoordinates: Coordinates | null;
    selectedPlaceId: number | null;
    onSelectPlace: (place: Place) => void;
};

export type TemporaryMarkerProps = {
    coordinates: Coordinates;
    onCoordinatesChange: (coordinates: Coordinates) => void;
    setIcon: L.DivIcon;
};

export type MessageDisplayProps = {
    message: {
        text: string;
        type: 'success' | 'error';
    } | null;
};

export interface NewPlace {
    UserID: number;
    Name: string;
    Latitude: number;
    Longitude: number;
}

export interface RegisterData {
    name: string;
    password: string;
}

export interface LoginResponse {
    ID: number;
    Name: string;
    Token: string;
}

export interface AuthProps {
    onClose: () => void;
    initialMode: AuthMode;
    setIsAuthenticated: (value: boolean) => void;
    setUserId: (value: number | null) => void;
}

export interface AddPlaceFormProps {
    onClose: () => void;
    onAddPlace: (place: NewPlace) => Promise<void>;
    userId: number | null;
    coordinates: Coordinates;
    onCoordinatesChange: (coordinates: Coordinates) => void;
}

export type ViewMode = 'list' | 'addPlace';
export type AuthMode = 'Log In' | 'Sign Up' | null;
