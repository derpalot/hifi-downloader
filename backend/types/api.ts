import type { Album, Cover, Lyrics, Track} from "./music.js";

export interface TrackCoverResponse {
    version: string;
    covers: Cover[];
}

export interface TrackLyricsResponse {
    version: string;
    lyrics: Lyrics;
}

export interface ManifestAttributes {
    trackPresentation: string;
    uri: string;
    formats: string[];
}

export interface Manifest {
    id: string;
    attributes: ManifestAttributes;
}

export interface ManifestEnvelope {
    data: Manifest;
    links: {
        self: string;
    };
}

export interface ApiResponse<T> {
    version: string;
    data: T;
}

export type TrackInfoResponse = ApiResponse<Track>;
export type TrackManifestResponse = ApiResponse<ManifestEnvelope>;
export type AlbumResponse = ApiResponse<Album>;
