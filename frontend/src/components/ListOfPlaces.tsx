import type { ListOfPlacesProps } from '../interfaces.ts';
import ListElement from './ListElement.tsx';


const ListOfPlaces = ({ places, onSelectPlace }: ListOfPlacesProps) => {
    return (
        <ul className='list-unstyled d-flex flex-column gap-2 w-100 m-0 p-3'>
            {places.map((place) => (
                <ListElement
                    key={place.ID}
                    place={place}
                    onSelect={onSelectPlace}
                    isSelected={false}
                />
            ))}
        </ul>
    );
};

export default ListOfPlaces;
