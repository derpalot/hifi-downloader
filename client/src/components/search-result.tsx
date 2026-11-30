import { useEffect, useState } from 'react';
import search from '../services/search.js';
import ErrorWindow from './error-window.js';
import ResultWindow from './result-window.js';
import type { SearchResults } from '../types/api.js';
import type { SearchDataMap, SearchKind } from '../search/registry.js';

type SearchResultsProps = {
    query: string;
    type: SearchKind;
    onClose: () => void;
}

function SearchResult({query, type, onClose}: SearchResultsProps) {
    const [results, setResults] = useState<SearchResults<SearchDataMap[SearchKind]>>();
    const [error, setError] = useState<Error | null>(null); 
    const [count, setCount] = useState(0);

    useEffect(() => {
        const fetchData = async () => {
            const info = await search(query, type, count);
            if (results) {
                const resultList = [...results.data, ...info.data];
                setResults({ header: results.header, data: resultList });
            } else {
                setResults(info);
            }
        }

        fetchData()
            .catch(err => setError(
                err instanceof Error ? err : new Error('An unexpected error occurred.')
            ));
    }, [count]);


    if (error) {
        return (
            <ErrorWindow
                error={error.message}
                onClose={onClose}
            />
        )
    }

    if (!results) {
        return (
            <div>Loading...</div>
        )
    }

    return (
        <ResultWindow
            query={query}
            header={results.header}
            data={results.data}
            onClose={onClose}
            loadMore={() => setCount(count + 20)}
        />
    );
}

export default SearchResult;
