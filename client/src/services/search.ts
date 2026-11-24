import { PAGE_SIZE } from '../config.js';
import { searchRegistry } from '../search/registry.js';
import type { SearchKind, SearchDataMap } from '../search/registry.js';
import type { SearchResults } from '../types/api.js';

export const search = async <K extends SearchKind>(
    query: string,
    type: K,
    offset: number = 0
): Promise<SearchResults<SearchDataMap[K]>> => {
    let res: Response;
    try {
        res = await fetch(`/search?q=${encodeURIComponent(query)}&type=${type}&limit=${PAGE_SIZE}&offset=${offset}`);
    } catch {
        throw new Error('Could not reach the server.');
    }

    console.log(res);
    if (!res.ok) {
        if (res.status === 500 || res.status === 502 || res.status === 503 || res.status === 504) {
            throw new Error('Backend is unreachable. Is the server running?');
        }
        throw new Error(`Search failed (${res.status})`);
    }
    const data = (await res.json()) as SearchDataMap[K][];
    return { header: searchRegistry[type], data };
};

export default search;
