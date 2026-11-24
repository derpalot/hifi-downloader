import { artistHeaders, albumHeaders, trackHeaders } from './headers.js';
import type { Artist, Album, Track, Header } from '../types/api.js';

export type SearchDataMap = {
    ALBUM: Album;
    TRACK: Track;
    ARTIST: Artist;
};

export type SearchKind = keyof SearchDataMap;

type SearchRegistry = {
    [K in SearchKind]: Header<SearchDataMap[K]>[];
};

export const searchRegistry: SearchRegistry = {
    ARTIST: artistHeaders,
    ALBUM: albumHeaders,
    TRACK: trackHeaders
}; 
