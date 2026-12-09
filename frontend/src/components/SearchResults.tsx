import type { Place } from '../../../backend/src/types';

interface Props {
    results: Place[];
    onSelect: (place: Place) => void;
}

const SearchResults = ({ results, onSelect }: Props) => {
    return (
        <div className="list-group w-100 mt-2 overflow-auto search-results">
            {results.length > 0 ? (
                results.map((place) => (
                    <button
                        key={place.ID}
                        type="button"
                        className="list-group-item list-group-item-action"
                        onClick={() => onSelect(place)}
                    >
                        {place.Name}
                    </button>
                ))
            ) : (
                <div className="list-group-item text-muted">
                    No places found
                </div>
            )}
        </div>
    );
};

export default SearchResults;
