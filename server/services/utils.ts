import { fetchTrackInfo, fetchAlbum } from '../services/tidal-api.js';
import type { DownloadType } from '../handlers/download.js';

export async function getTrackCount(type: DownloadType, id: number): Promise<number> {
    if (type === 'TRACK') {
        return 1;
    }
    return (await fetchAlbum(id)).numberOfTracks;
}

export async function getTitle(type: DownloadType, id: number): Promise<string> {
    let info;
    if (type === 'TRACK') {
        info = await fetchTrackInfo(id)
    } else {
        info = await fetchAlbum(id)
    }
    return info.title;
}
