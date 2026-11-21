import http from 'http';
import path from 'path';
import { tmpdir } from 'os';
import { pipeline } from 'stream';
import { mkdtemp, rm } from 'fs/promises';
import downloadAlbum from '../services/album-downloader.js';
import downloadTrack from '../services/track-downloader.js';
import zipDownloads from '../services/utils.js';

export type DownloadType = 'ALBUM' | 'TRACK';

const downloaders = {
    TRACK: downloadTrack,
    ALBUM: downloadAlbum,
}

export async function handleDownload(res: http.ServerResponse, type: DownloadType, id: number): Promise<void> {
    const tmp = await mkdtemp(path.join(tmpdir(), 'tidal-dl-')); 
    const cleanup = () => void rm(tmp, { recursive: true, force: true }).catch(() => {});
    res.once('close', cleanup);
    try {
        const files = await downloaders[type as DownloadType](id, tmp)
        const fileName = files[0].split(path.sep)[0]
        const zip = zipDownloads(files);
        res.writeHead(200, {
            'Content-Type': 'application/zip',
            'Content-Disposition': `attachment; filename=${encodeURIComponent(fileName)}.zip`,
        });
        pipeline(zip.outputStream, res, (err) => {
            if (err) console.error('Download stream failed:', err);
        });
    } catch (err) {
        console.error(err);
        if (res.headersSent) {
            res.destroy();
        } else {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'text/plain');
            res.end('Invalid Download');
        }
    }
}
