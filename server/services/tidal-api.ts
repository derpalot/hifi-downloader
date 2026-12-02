import config from '../config.js';
import type * as Tidal from '../types/api.js';
import type * as Music from '../types/music.js';

// ----- Helper -----

async function tidalFetch<T>(path: string): Promise<T> {
    let response: Response; 
    try {
        response = await fetch(`${config.tidalAPI}${path}`, {
            signal: AbortSignal.timeout(config.timeout)
        });
    } catch (err) {
        throw new Error(`Could not reach Tidal type at ${config.tidalAPI}`, { cause: err });
    }

    if (!response.ok) {
        throw new Error(`Tidal type error: ${response.status} ${response.statusText}`);
    }
    
    return response.json();
}

// ----- Connection -----

export async function testConnection(): Promise<string> {
    await tidalFetch<Response>('/');
    return config.tidalAPI;
}

// ----- Getters -----

export async function fetchTrackInfo(id: number): Promise<Music.Track> {
    const res = await tidalFetch<Tidal.TrackInfoResponse>(`/info/?id=${id}`);
    return res.data;
}

export async function fetchAlbum(id: number): Promise<Music.Album> {
    const res = await tidalFetch<Tidal.AlbumResponse>(`/album/?id=${id}`);
    return res.data;
}

export async function fetchCoverArt(id: number): Promise<Music.Cover[]> {
    const res = await tidalFetch<Tidal.TrackCoverResponse>(`/cover/?id=${id}`)
    return res.covers;
}

export async function fetchLyrics(id: number): Promise<Music.Lyrics | null> {
    try {
        const res = await tidalFetch<Tidal.TrackLyricsResponse>(`/lyrics/?id=${id}`);
        return res.lyrics;
    } catch (err) {
        if (err instanceof Error && err.message.startsWith('Tidal type error: 404')) {
            return null;
        }
        throw err;
    }
}

export async function fetchTrackManifest(id: number): Promise<Tidal.Manifest> {
    const res = await tidalFetch<Tidal.TrackManifestResponse>(`/trackManifests/?id=${id}`)
    return res.data.data;
}

export async function fetchArtist(id: number): Promise<Tidal.ArtistResponse> {
    const res = await tidalFetch<Tidal.ArtistResponse>(`/artist/?f=${id}`)
    return res;
}

// ----- Search Functions -----

export async function searchTracks(query: string, limit: number, offset: number): Promise<Tidal.SearchResponse<Music.Track[]>> {
    const res = await tidalFetch<Tidal.SearchTrackResponse>(`/search/?s=${encodeURIComponent(query)}&limit=${limit}&offset=${offset}`);
    return res.data;
}

export async function searchAlbums(query: string, limit: number, offset: number): Promise<Tidal.SearchResponse<Music.Album[]>> {
    const res = await tidalFetch<Tidal.SearchAlbumResponse>(`/search/?al=${encodeURIComponent(query)}&limit=${limit}&offset=${offset}`);
    return res.data.albums;
}

export async function searchArtists(query: string, limit: number, offset: number): Promise<Tidal.SearchResponse<Music.Artist[]>> {
    const res = await tidalFetch<Tidal.SearchArtistResponse>(`/search/?a=${encodeURIComponent(query)}&limit=${limit}&offset=${offset}`);
    return res.data.artists;
}
