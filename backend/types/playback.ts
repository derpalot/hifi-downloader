export interface Segment {
    resolvedUri: string;
    map: {
        resolvedUri: string;
    };
}

export interface Playlist {
    attributes: {
        CODECS: string;
        BANDWIDTH: number;
        AUDIOSAMPLINGRATE: string;
    };
    segments: Segment[];
}

export interface AudioTrack {
    default: boolean;
    autoselect: boolean;
    language: string;
    playlists: Playlist[];
}
