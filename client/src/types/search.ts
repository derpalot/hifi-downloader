import type { ReactNode } from 'react';
import { artistHeaders, albumHeaders, trackHeaders } from '../components/headers.js';
import type { Artist, Album, Track } from './api.js';

export type SearchResults<T extends { id : number}> = {
    limit: number;
    offset: number;
    total: number;
    header: Header<T>[];
    data: T[];
}

export type Header<T> = {
    key: keyof T & string;          
    label: string;
    render: (row: T) => ReactNode;
}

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
