import { config } from "../config.js";
import type * as api from "../types/api.js";
import type * as music from "../types/music.js";

async function tidalFetch<T>(path: string, params = {}): Promise<T> {
    let response: Response; 
    try {
        response = await fetch(`${config.tidalAPI}${path}`);
    } catch (err) {
        throw new Error(`Could not reach Tidal API at ${config.tidalAPI}`, { 
            cause: err 
        });
    }

    if (!response.ok) {
        throw new Error(`Tidal API error: ${response.status} ${response.statusText}`);
    }
    
    return (response.json()) as Promise<T>;
}

export async function getTrackInfo(id: number): Promise<music.Track> {
    const res = await tidalFetch<api.TrackInfoResponse>(`/info/?id=${id}`);
    return res.data;
}

export async function getAlbum(id: number): Promise<music.Album> {
    const res = await tidalFetch<api.AlbumResponse>(`/album/?id=${id}`);
    return res.data;
}

export async function getTrackManifest(id: number): Promise<api.Manifest> {
    const res = await tidalFetch<api.TrackManifestResponse>(`/trackManifests/?id=${id}`)
    return res.data.data;
}

export async function getCoverArt(id: number): Promise<music.Cover[]> {
    const res = await tidalFetch<api.TrackCoverResponse>(`/cover/?id=${id}`)
    return res.covers;
}

export async function getLyrics(id: number): Promise<music.Lyrics | null> {
    try {
        const res = await tidalFetch<api.TrackLyricsResponse>(`/lyrics/?id=${id}`);
        return res.lyrics;
    } catch (err) {
        if (err instanceof Error && err.message.startsWith("Tidal API error: 404")) {
            return null;
        }
        throw err;
    }
}

//TODO search function
export async function searchAlbum(input: string) {
}

export async function searchTrack(input: string) {
}

export async function searchArtist(input: string) {
}
