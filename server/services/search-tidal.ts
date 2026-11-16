import { searchAlbums, searchArtists, searchTracks } from './tidal-api.js'

export async function handleAlbumSearch(query: string) {
    return await searchAlbums(query);
}

export async function handleArtistSearch(query: string) {
    return await searchArtists(query);
}

export async function handleTrackSearch(query: string) {
    return await searchTracks(query) 
}
