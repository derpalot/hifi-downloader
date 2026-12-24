import { config } from '../config.js';
import type { AudioQuality } from '../types/api.js';
import { type SearchKind, type SearchDataMap, type SearchResults, searchRegistry } from '../types/search.js';

interface Item {
    audioQuality?: AudioQuality;
}

export const search = async <K extends SearchKind>(
    query: string,
    type: K,
    offset: number = 0
): Promise<SearchResults<SearchDataMap[K]>> => {
    let res: Response;
    try {
        res = await fetch(`/search?q=${encodeURIComponent(query)}&type=${type}&limit=${config.pageSize}&offset=${offset}`);
    } catch {
        throw new Error('Could not reach the server.');
    }

    if (!res.ok) {
        if (res.status === 500 || res.status === 502
            || res.status === 503 || res.status === 504) {
            throw new Error('Backend is unreachable. Is the server running?');
        } else if (res.status === 400 || res.status === 404
            || res.status === 406 || res.status === 429) {
            throw new Error(`Search failed (${res.status})`);
        } else {
            throw new Error(`Unexpected error occured: (${res.status})`);
        }
    }
    const body = (await res.json());
    const lossless = body.items.filter(
      (item: Item) => !('audioQuality' in item) || item.audioQuality === config.preferredQuality
    );

    return {    header: searchRegistry[type].headers,
                items:  lossless,
                limit:  body.limit,
                nextOffset: body.offset + body.limit,
                offset: body.offset,
                total:  body.totalNumberOfItems
    };
};

export default search;
