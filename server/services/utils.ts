import { getAudioTrack, getTrackPlaylist } from '../services/track-downloader.js';
import { fetchTrackInfo, fetchAlbum } from '../services/tidal-api.js';
import type { DownloadType } from '../handlers/download.js';

export async function getTitle(type: DownloadType, id: number): Promise<string> {
    let info;
    if (type === 'TRACK') {
        info = await fetchTrackInfo(id)
    } else {
        info = await fetchAlbum(id)
    }
    return info.title;
}

async function trackAvail(id: number): Promise<boolean> {
    try {
        const track = await getAudioTrack(id);
        getTrackPlaylist(track.playlists);
        return true;
    } catch {
        return false;
    }
}

export async function getAvail(type: DownloadType, id: number): Promise<boolean> {
    if (type === 'TRACK') {
        return await trackAvail(id);
    } else {
        const album = await fetchAlbum(id)
        for (const track of album.items) {
            if (!await trackAvail(track.item.id)) return false;
        }
    }
    return true
}
