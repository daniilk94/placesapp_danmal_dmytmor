import type { ListElementProps } from '../interfaces';

const ListElement = ({ place, onSelect }: ListElementProps) => {
    return (
        <li>
            <button type="button" onClick={() => onSelect(place)}>
                {place.Name}
            </button>
        </li>
    );
};

export default ListElement;
