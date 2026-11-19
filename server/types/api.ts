import type { Artist, Album, Cover, Lyrics, Track} from "./music.js";

// ----- Shared Interfaces -----

export interface ApiResponse<T> {
    version: string;
    data: T;
}

export interface SearchResponse<T> {
    limit: number;
    offset: number;
    totalNumberOfItems: number;
    items: T;
}

// ----- Track -----

export interface Manifest {
    id: string;
    attributes: {
        trackPresentation: string;
        uri: string;
        formats: string[];
    };
}

export interface ManifestEnvelope {
    data: Manifest;
    links: {
        self: string;
    };
}

export interface TrackCoverResponse {
    version: string;
    covers: Cover[];
}

export interface TrackLyricsResponse {
    version: string;
    lyrics: Lyrics;
}

export type TrackInfoResponse = ApiResponse<Track>;
export type TrackManifestResponse = ApiResponse<ManifestEnvelope>;

// ----- Artist -----

export interface ArtistResponse {
    version: string;
    albums: {
        items: Album[];
    };
    tracks: Track[];
}

// ----- Album -----

export type AlbumResponse = ApiResponse<Album>;

// ----- Search -----

export type SearchTrackResponse = ApiResponse<SearchResponse<Track[]>>;
export type SearchAlbumResponse = ApiResponse<{ albums: SearchResponse<Album[]> }>;
export type SearchArtistResponse = ApiResponse<{ artists: SearchResponse<Artist[]> }>;


