import { useContext, createContext } from 'react';
import type { SearchDataMap, SearchKind, SearchResults } from '../types/search.js';

type SearchContextValue = {
    results: SearchResults<SearchDataMap[SearchKind]>;
    loadMore?: () => void;
};

export const SearchContext = createContext<SearchContextValue | null>(null);

export function useSearchContext() {
    const context = useContext(SearchContext);
    if (!context) {
        throw new Error('useSearchContext must be used within a SearchProvider');
    }
    return context;
}
