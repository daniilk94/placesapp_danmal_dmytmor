import type { Place } from '../../backend/src/types';

export type PlacesProps = {
    places: Place[];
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
