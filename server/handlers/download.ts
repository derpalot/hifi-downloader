import http from 'http';
import path from 'path';
import { ZipFile } from 'yazl';
import { tmpdir } from 'os';
import { pipeline } from 'stream/promises';
import { mkdtemp, rm } from 'fs/promises';
import { fetchInfo } from './precheck.js';
import { fetchAlbum } from '../services/tidal-api.js';
import assembleAlbum from '../services/assemble-album.js';
import assembleTrack from '../services/assemble-track.js';
import type { ZipEntry } from '../types/download.js';

export type DownloadType = 'ALBUM' | 'TRACK';

export async function handleDownload(
    res: http.ServerResponse, 
    type: DownloadType, 
    id: number
): Promise<void> {
    const ac = new AbortController();
    const tmp = await mkdtemp(path.join(tmpdir(), 'tidal-dl-'));
    res.once('close', () => { if (!res.writableFinished) ac.abort(); });

    try {
        if (ac.signal.aborted) return;
        
        const info = await fetchInfo(type, id);

        res.writeHead(200, {
            'Content-Type': 'application/zip',
            'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent(info.title)}.zip`,
        });

        res.flushHeaders();

        const zip = new ZipFile();
        zip.on('error', err => { console.error('Zip failed:', err); ac.abort(); });
        const sent = pipeline(zip.outputStream, res, { signal: ac.signal });

        const onFile = (file: ZipEntry) => {
            if (!ac.signal.aborted) zip.addFile(file.source, file.archivePath, { compress: false });
        };

        const assembled = (async () => {
            if (type === 'ALBUM') {
                await assembleAlbum(id, tmp, onFile);
            } else if (type === 'TRACK') {
                const date = 'album' in info ? (await fetchAlbum(info.album.id)).releaseDate : info.releaseDate;
                await assembleTrack(id, tmp, date, onFile);
            }
            zip.end();
        })().catch(err => { ac.abort(); throw err; });

        for (const r of await Promise.allSettled([assembled, sent])) {
            if (r.status === 'rejected') console.error('Download failed:', r.reason);
        }
    } finally {
        await rm(tmp, { recursive: true, force: true }).catch(console.error);
    }
}
