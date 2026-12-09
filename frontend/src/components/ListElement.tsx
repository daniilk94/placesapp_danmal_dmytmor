import type { ListElementProps } from '../interfaces';

const ListElement = ({ place, onSelect, isSelected }: ListElementProps) => {
    return (
        <li id={`place-${place.ID}`}>
            <button
                type="button"
                className={`btn w-100 text-white ${isSelected ? 'btn-danger' : 'btn-primary'}`}
                style={{
                    minHeight: '48px',
                }}
                onClick={() => onSelect(place)}
            >
                {place.Name}
            </button>
            <div className={`collapse ${isSelected ? 'show' : ''}`}>
                <div className="card card-body mt-2">
                    <p>
                        <strong>Latitude: </strong>
                        {place.Latitude}
                    </p>
                    <p>
                        <strong>Longitude: </strong>
                        {place.Longitude}
                    </p>
                </div>
            </div>
        </li>
    );
};

export default ListElement;
