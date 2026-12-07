
import type { Place } from '../../../backend/src/types';
import { searchResultItemStyle } from '../styles/styles';

interface Props {
    results: Place[];
    onSelect: (place: Place) => void;
}

const SearchResults = ({ results, onSelect }: Props) => {
    return (
        <div style={{
            width: '100%',
            marginTop: '6px',
            maxHeight: '250px',
            overflowY: 'auto',
            background: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
        }}>
            {results.length > 0 ? (
                results.map(place => (
                    <div
                        key={place.ID}
                        style={searchResultItemStyle}
                        onClick={() => onSelect(place)}
                    >
                        {place.Name}
                    </div>
                ))
            ) : (
                <div style={searchResultItemStyle}>
                    No places found
                </div>
            )}
        </div>
    );
};

export default SearchResults;
