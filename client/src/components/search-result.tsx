import ResultWindow from './result-window.js';
import ErrorWindow from './error-window.js';
import type { SearchResults } from '../types/api.js';

type SearchResultsProps = {
    error: string | null;
    query: string;
    results: SearchResults | null;
    onClose: () => void;
    onClick: () => void;
}

function SearchResult({error, query, results, onClose, onClick}: SearchResultsProps) {

    if (!error && !results) {
        return;
    } else if (error) {
        return (
            <ErrorWindow 
                error={error}
                onClick={onClick}
            />
        )
    } else if (results) {
        return (
            <ResultWindow
                query={query}
                results={results}
                onClose={onClose}
            />
        )
    }
}

export default SearchResult;
