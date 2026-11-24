import { useEffect, useState } from 'react';
import ResultWindow from './result-window.js';
import ErrorWindow from './error-window.js';
import search from '../services/search.js';
import type { SearchResults } from '../types/api.js';
import type { SearchDataMap, SearchKind } from '../search/registry.js';

type SearchResultsProps = {
    query: string;
    type: SearchKind;
    onClose: () => void;
}

function SearchResult({query, type, onClose}: SearchResultsProps) {
    const [results, setResults] = useState<SearchResults<SearchDataMap[SearchKind]> | null>(null);
    const [error, setError] = useState<Error | null>(null); 

    useEffect(() => {
        search(query, type, 0)
            .then(setResults)
            .catch(err => setError(
                err instanceof Error ? err : new Error('An unexpected error occurred.')
            ));
    }, [query, type]);

    if (error) {
        return (
            <ErrorWindow
                error={error.message}
                onClick={onClose}
            />
        )
    }

    if (!results) {
        return <div>Loading...</div>;
    }

    return (
        <ResultWindow
            query={query}
            header={results.header}
            data={results.data}
            onClose={onClose}
        />
    );
}

export default SearchResult;
