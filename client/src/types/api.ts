import type { ReactNode } from 'react';
export type DownloadType = 'TRACK' | 'ALBUM';

export type SearchResults<T extends { id : number}> = {
    header: Header<T>[];
    data: T[];
}

export type Header<T> = {
    key: keyof T & string;          
    label: string;
    render: (row: T) => ReactNode;
}

export type AlbumItem = {
    item: Track;
    type: string;
}

export type Track = {
    id: number;
    title: string;
    duration: number;
    streamStartDate: string;
    trackNumber: number;
    volumeNumber: number;
    version: string;
    explicit: boolean;
    audioQuality: string;
    audioModes: string[];
    artist: Artist;
    artists: Artist[];
    album: Album;
}

export type Artist = {
    id: number; 
    name: string;
    picture: string;
}

export type Album = {
    id: number;
    title: string;
    cover: string;
    numberOfTracks: number;
    numberOfVolumes: number;
    releaseDate: string;
    artist: Artist;
    artists: Artist[];
    items: AlbumItem[];
}
