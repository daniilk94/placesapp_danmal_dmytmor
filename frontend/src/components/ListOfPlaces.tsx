import type { PlacesProps } from '../interfaces.ts';
import ListElement from './ListElement.tsx';

import { listStyle } from '../styles/styles';

const ListOfPlaces = ({ places }: Pick<PlacesProps, 'places'>) => {

    return (
        <ul style={listStyle}>
            {places.map((p) => (
                <ListElement key={p.ID} name={p.Name} />
            ))}
        </ul>
    );
};

export default ListOfPlaces;
