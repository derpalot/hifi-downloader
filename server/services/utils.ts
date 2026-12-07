import config from '../config.js';
import { fetchTrackInfo, fetchAlbum } from '../services/tidal-api.js';
import type { DownloadType } from '../handlers/download.js';

export async function getTitle(type: DownloadType, id: number): Promise<string> {
    let info;
    if (type === 'TRACK') {
        info = await fetchTrackInfo(id);
    } else {
        info = await fetchAlbum(id);
    }
    return info.title;
}

export async function getAvailable(type: DownloadType, id: number): Promise<boolean> {
    let info;
    if (type === 'TRACK') {
        info = await fetchTrackInfo(id);
    } else {
        info = await fetchAlbum(id);
    }
    return info.audioQuality.includes(config.quality)
}

export async function getReleaseDate(id: number): Promise<string>{
    const { album } = await fetchTrackInfo(id);
    const { releaseDate } = await fetchAlbum(album.id);
    return releaseDate;
}
