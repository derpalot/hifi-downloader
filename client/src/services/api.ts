import { PAGE_SIZE } from '../config.js';
import type { SearchKind, SearchResults } from '../types/api.js';

export const search = async (query: string, type: SearchKind, offset: number = 0): Promise<SearchResults> => {
    const res = await fetch(`/search?q=${encodeURIComponent(query)}&type=${type}&limit=${PAGE_SIZE}&offset=${offset}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
    const data = await res.json();

     const results = data.map((item: any) => ({
        ...item,
        kind: type,
    }));

    return results;
};

export default search;
