import type { Place } from '../../../backend/src/types';
import SearchResults from './SearchResults';

interface Props {
    searchQuery: string;
    searchResults: Place[];
    isSearchOpen: boolean;
    onSearchChange: (value: string) => void;
    onSearch: () => void;
    onSelectPlace: (place: Place) => void;
}

const PlaceSearch = ({
    searchQuery,
    searchResults,
    isSearchOpen,
    onSearchChange,
    onSearch,
    onSelectPlace,
}: Props) => {
    return (
        <div className="w-100 flex-grow-1 position-relative">
            <div className="input-group">
                <input
                    type="text"
                    placeholder="Search places..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="form-control"
                />

                <button className="btn btn-primary" onClick={onSearch}>
                    Search
                </button>
            </div>

            {isSearchOpen && searchQuery.trim() !== '' && (
                <SearchResults
                    results={searchResults}
                    onSelect={onSelectPlace}
                />
            )}
        </div>
    );
};

export default PlaceSearch;
