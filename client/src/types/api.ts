export type SearchType = 'TRACK' | 'ALBUM' | 'ARTIST';
export type DownloadType = 'TRACK' | 'ALBUM';

export interface AlbumItem {
    item: Track;
    type: string;
}

export interface Track {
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

export interface Artist {
    id: number; 
    name: string;
    picture: string;
}

export interface Album {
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
