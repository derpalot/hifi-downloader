import type { ReactNode } from 'react';
import { artistHeaders, albumHeaders, trackHeaders } from '../components/headers.js';
import type { Artist, Album, Track } from './api.js';

export type SearchResults<T extends { id : number}> = {
    limit: number;
    nextOffset: number;
    offset: number;
    total: number;
    header: Header<T>[];
    items: T[];
}

export type Header<T> = {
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
    [K in SearchKind]: {
        headers: Header<SearchDataMap[K]>[];
        onSelect?: (row: SearchDataMap[K]) => void;
    }
};

export const searchRegistry: SearchRegistry = {
    ARTIST: { headers: artistHeaders},
    ALBUM:  { headers: albumHeaders},
    TRACK:  { headers: trackHeaders },
};
