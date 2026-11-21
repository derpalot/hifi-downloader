export type DownloadType = 'TRACK' | 'ALBUM';
export type SearchKind = 'TRACK' | 'ALBUM' | 'ARTIST';
export type SearchResults = Track[] | Album[] | Artist[];

export interface AlbumItem {
    item: Track;
    type: string;
}

export interface Track {
    kind: "TRACK";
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
    kind: "ARTIST";
    id: number; 
    name: string;
    picture: string;
}

export interface Album {
    kind: "ALBUM";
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
