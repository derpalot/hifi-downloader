import { useEffect, useState } from 'react';
import search from '../services/search.js';
import { type Status } from '../components/status.js';
import { StatusWindow } from '../windows/status-window.js';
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
                    return { ...info, items: [...prev.items, ...info.items] };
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

    const loadMore = results.items.length < results.total 
        ? () => setOffset(results.items.length) 
        : undefined;

    return (
        <ResultWindow
            type={type}
            results={results}
            query={query}
            onClose={onClose}
            loadMore={loadMore}
        />
    );
}

export default SearchResult;
