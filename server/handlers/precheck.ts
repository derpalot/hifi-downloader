import http from 'http';
import config from '../config.js';
import type { DownloadType } from './download.js';
import { fetchTrackInfo, fetchAlbum } from '../services/tidal-api.js';

export async function fetchInfo(type: DownloadType, id: number) {
    if (type === 'TRACK') return fetchTrackInfo(id);
    if (type === 'ALBUM') return fetchAlbum(id);
    throw new Error('Invalid Download Type');
}

function assertQuality(info: { audioQuality: string }) {
    if (!info.audioQuality.includes(config.quality)) {
        throw new Error('Quality standards are not met');
    }
}

export async function precheck(res: http.ServerResponse, type: DownloadType, id: number) {
    try {
        const info = await fetchInfo(type, id);
        assertQuality(info);
        res.writeHead(200, { 'Content-Type': 'application/zip' });
        res.end();
    } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ err: 'Unable to prepare download' }));
    }
}
