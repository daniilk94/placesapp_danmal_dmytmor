
import type { Place } from '../../../backend/src/types';
import SearchResults from './SearchResults';
import {
    searchContainerStyle,
    searchInputStyle,
    searchButtonStyle,
    searchWrapperStyle,
} from '../styles/styles';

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
        <div style={searchWrapperStyle}>
            <div style={searchContainerStyle}>
                <input
                    type="text"
                    placeholder="Search places..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    style={searchInputStyle}
                />

                <button
                    style={searchButtonStyle}
                    onClick={onSearch}
                >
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
