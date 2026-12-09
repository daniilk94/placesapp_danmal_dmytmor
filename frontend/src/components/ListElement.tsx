import type { ListElementProps } from '../interfaces';
import { listElementStyle } from '../styles/styles';

const ListElement = ({ place, onSelect, isSelected }: ListElementProps) => {
    return (
        <li>
            <button
                type="button"
                style={{
                    ...listElementStyle,
                    backgroundColor: isSelected ? '#ec4556' : '#357de9',
                }}
                onClick={() => onSelect(place)}
            >
                {place.Name}
            </button>
        </li>
    );
};

export default ListElement;
