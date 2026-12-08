import type { ListOfPlacesProps } from '../interfaces.ts';
import ListElement from './ListElement.tsx';

import { listStyle } from '../styles/styles';

const ListOfPlaces = ({ places, onSelectPlace }: ListOfPlacesProps) => {
    return (
        <ul style={listStyle}>
            {places.map((place) => (
                <ListElement key={place.ID} place={place} onSelect={onSelectPlace} />
            ))}
        </ul>
    );
};

export default ListOfPlaces;
