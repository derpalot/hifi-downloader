import config from '../config.js';
import type * as type from '../types/index.js';

// ----- Template -----

async function tidalFetch<T>(path: string): Promise<T> {
    let response: Response; 
    try {
        response = await fetch(`${config.tidalAPI}${path}`, {
            signal: AbortSignal.timeout(config.timeout)
        });
    } catch (err) {
        throw new Error(`Could not reach Tidal type at ${config.tidalAPI}`, { 
            cause: err 
        });
    }

    if (!response.ok) {
        throw new Error(`Tidal type error: ${response.status} ${response.statusText}`);
    }
    
    return (response.json()) as Promise<T>;
}

// ----- Getters -----

export async function testConnection(): Promise<string> {
    await tidalFetch<Response>('/');
    return config.tidalAPI;
}

// ----- Getters -----

export async function fetchTrackInfo(id: number): Promise<type.Track> {
    const res = await tidalFetch<type.TrackInfoResponse>(`/info/?id=${id}`);
    return res.data;
}

export async function fetchAlbum(id: number): Promise<type.Album> {
    const res = await tidalFetch<type.AlbumResponse>(`/album/?id=${id}`);
    return res.data;
}

export async function fetchTrackManifest(id: number): Promise<type.Manifest> {
    const res = await tidalFetch<type.TrackManifestResponse>(`/trackManifests/?id=${id}`)
    return res.data.data;
}

export async function fetchCoverArt(id: number): Promise<type.Cover[]> {
    const res = await tidalFetch<type.TrackCoverResponse>(`/cover/?id=${id}`)
    return res.covers;
}

export async function fetchArtist(id: number): Promise<type.ArtistResponse> {
    const res = await tidalFetch<type.ArtistResponse>(`/artist/?f=${id}`)
    return res;
}

export async function fetchLyrics(id: number): Promise<type.Lyrics | null> {
    try {
        const res = await tidalFetch<type.TrackLyricsResponse>(`/lyrics/?id=${id}`);
        return res.lyrics;
    } catch (err) {
        if (err instanceof Error && err.message.startsWith('Tidal type error: 404')) {
            return null;
        }
        throw err;
    }
}

// ----- Search Functions -----

export async function searchTracks(query: string, limit: number=config.limit, offset: number=0): Promise<type.Track[]> {
    const res = await tidalFetch<type.SearchTrackResponse>(`/search/?s=${encodeURIComponent(query)}&limit=${limit}&offset=${offset}`);
    return res.data.items;
}

export async function searchAlbums(query: string, limit: number=config.limit, offset: number=0): Promise<type.Album[]> {
    const res = await tidalFetch<type.SearchAlbumResponse>(`/search/?al=${encodeURIComponent(query)}&limit=${limit}&offset=${offset}`);
    return res.data.albums.items;
}

export async function searchArtists(query: string, limit: number=config.limit, offset: number=0): Promise<type.Artist[]> {
    const res = await tidalFetch<type.SearchArtistResponse>(`/search/?a=${encodeURIComponent(query)}&limit=${limit}&offset=${offset}`);
    return res.data.artists.items;
}
