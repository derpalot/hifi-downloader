import http from 'http';
import config from '../config.js';
import { searchAlbums, searchArtists, searchTracks } from '../services/index.js';

const searchers = {
    TRACK: searchTracks,
    ALBUM: searchAlbums,
    ARTIST: searchArtists
} as const;

const isSearchType = (t: string | null): t is SearchType => (
    t !== null && Object.hasOwn(searchers, t)
);

export type SearchType = keyof typeof searchers;

// add try and catch here when searching but hifi api is not running
export async function handleSearch(
    res: http.ServerResponse, 
    query: string | null, 
    type: SearchType, 
    limit: number = config.limit, 
    offset: number = 0
): Promise<void>{
    let statusCode = 400;
    let results = JSON.stringify({ error: 'Missing or invalid "q" or "type" parameter' });

    try {
        if (query && isSearchType(type)) {
            statusCode = 200;
            results = JSON.stringify(await searchers[type](query, limit, offset));
        }

    } catch (err) {
        statusCode = 500;
        results = JSON.stringify(err);
    }
    res.writeHead(statusCode, {'Content-Type': 'application/json'});
    res.end(results);
}
