import { useEffect, useState } from 'react';
import search from '../services/search.js';
import { SearchContext } from './search-context.js';
import { type Status, StatusWindow } from '../windows/status-window.js';
import ResultWindow from '../windows/result-window.js';
import type { SearchDataMap, SearchKind, SearchResults } from '../types/search.js';

type SearchResultsProps = {
    query: string;
    type: SearchKind;
    onClose: () => void;
}

function SearchResult({query, type, onClose}: SearchResultsProps) {
    const [results, setResults] = useState<SearchResults<SearchDataMap[SearchKind]>>();
    const [status, setStatus] = useState<Status>('loading'); 
    const [message, setMessage] = useState('loading...'); 
    const [offset, setOffset] = useState(0);

    useEffect(() => {
        async function load() {
            setStatus('loading');
            setMessage('loading...');

            try {
                const info = await search(query, type, offset);

                setResults(prev => {
                    if (!prev || offset === 0) return info;
                    return { ...info, data: [...prev.data, ...info.data] };
                });
            } catch {
                setStatus('error');
                setMessage('An unexpected error occurred.');
            }
        }

        load();
    }, [offset]);



    if (!results) {
        return (
            <StatusWindow type={status} message={message} onClose={onClose}/>
        )
    }

    const loadMore = results.data.length < results.total 
        ? () => setOffset(results.data.length) 
        : undefined;

    return (
        <SearchContext value={{results, loadMore}}>
            <ResultWindow
                query={query}
                onClose={onClose}
            />
        </SearchContext>
    );
}

export default SearchResult;
