import { useEffect, useState } from 'react';
import search from '../services/search.js';
import StatusWindow from './status-window.js';
import ResultWindow from './result-window.js';
import type { SearchDataMap, SearchKind, SearchResults, Status } from '../types/search.js';

type SearchResultsProps = {
    query: string;
    type: SearchKind;
    onClose: () => void;
}

function SearchResult({query, type, onClose}: SearchResultsProps) {
    const [results, setResults] = useState<SearchResults<SearchDataMap[SearchKind]>>();
    const [status, setStatus] = useState<Status>('loading'); 
    const [message, setMessage] = useState('loading...'); 
    const [count, setCount] = useState(0);

    useEffect(() => {
        setStatus('loading');
        setMessage('loading...');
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
            .catch(() => { setStatus('error');
                         setMessage('An unexpected error occurred.');});
    }, [count]);


    if (!results ) {
        return (
            <StatusWindow
                type={status}
                message={message}
                onClose={onClose}
            >
            </StatusWindow>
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
