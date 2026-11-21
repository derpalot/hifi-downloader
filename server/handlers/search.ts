import http from 'http';
import { searchAlbums, searchArtists, searchTracks } from '../services/index.js';

const searchers = {
    TRACK: searchTracks,
    ALBUM: searchAlbums,
    ARTIST: searchArtists
} as const;

export type SearchType = keyof typeof searchers;

const isSearchType = (t: string | null): t is SearchType =>
    t !== null && Object.hasOwn(searchers, t);

export async function handleSearch(res: http.ServerResponse, query: string | null, type: SearchType): Promise<void>{
    let results = JSON.stringify({ error: 'Missing or invalid "q" or "type" parameter' });
    let statusCode = 400;

    if (query && isSearchType(type)) {
        statusCode = 200;
        results = JSON.stringify(await searchers[type](query));
    }
    res.writeHead(statusCode, {'Content-Type': 'application/json'});
    res.end(results);
}
