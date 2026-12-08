export type AudioQuality = 'LOW' | 'HIGH' | 'LOSSLESS' | 'HI_RES_LOSSLESS'; 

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

export type Discography = {
    version: string;
    albums: { items: Album[]; };
    tracks: Track[];
}

export type Album = {
    id: number;
    title: string;
    cover: string;
    numberOfTracks: number;
    numberOfVolumes: number;
    releaseDate: string;
    audioQuality: string;
    explicit: boolean;
    artist: Artist;
    artists: Artist[];
    items: AlbumItem[];
}
