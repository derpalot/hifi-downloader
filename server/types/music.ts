// ----- Artist ----- 

export interface Artist {
    id: number; 
    name: string;
    picture: string;
}

// ----- Album ----- 

export interface AlbumSummary {
    id: number;
    title: string;
    cover: string;
}

export interface AlbumItem {
    item: Track;
    type: string;
}

export interface Album extends AlbumSummary {
    numberOfTracks: number;
    numberOfVolumes: number;
    releaseDate: string;
    audioQuality: string;
    explicit: boolean;
    artist: Artist;
    artists: Artist[];
    items: AlbumItem[];
}

// ----- Track -----

export interface Lyrics {
    trackId: number;
    subtitles: string;
}

export interface Cover {
    id: number;
    name: string;
    "1280": string;
    "640": string;
    "80": string;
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
    album: AlbumSummary;
}
