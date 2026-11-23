import { PAGE_SIZE } from '../config.js';
import type { SearchKind, SearchResults } from '../types/api.js';

export const search = async (query: string, type: SearchKind, offset: number = 0): Promise<SearchResults> => {
    let res: Response;
    try {
        res = await fetch(`/search?q=${encodeURIComponent(query)}&type=${type}&limit=${PAGE_SIZE}&offset=${offset}`);
    } catch {
        throw new Error('Could not reach the server.');
    }

    if (!res.ok) {
        if (res.status === 500 || res.status === 502 || res.status === 503 || res.status === 504) {
            throw new Error('Backend is unreachable. Is the server running?');
        }
        throw new Error(`Search failed (${res.status})`);
    }
    const data = await res.json();

     const results = data.map((item: any) => ({
        ...item,
        kind: type,
    }));

    return results;
};

export default search;
