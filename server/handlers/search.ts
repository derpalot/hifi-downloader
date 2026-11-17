import http from 'http';
import { searchAlbums, searchArtists, searchTracks } from '../services/index.js';

export type SearchType = 'album' | 'artist' | 'track';

const searchers = {
    track: searchTracks,
    album: searchAlbums,
    artist: searchArtists
}

export async function handleSearch(res: http.ServerResponse, query: string | null, type: SearchType): Promise<void>{
    let results = JSON.stringify({ error: 'Missing or invalid "q" or "type" parameter' });
    let statusCode = 400;
    if (query && Object.hasOwn(searchers, type)) {
        statusCode = 200;
        results = JSON.stringify(await searchers[type](query));
    }
    res.statusCode = statusCode;
    res.writeHead(statusCode, {'Content-Type': 'application/json'});
    res.end(results);
}
