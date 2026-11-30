import http from 'http';
import path from 'path';
import { ZipFile } from 'yazl';
import { tmpdir } from 'os';
import { pipeline } from 'stream';
import { mkdtemp, rm } from 'fs/promises';
import { getTitle, getTrackCount } from '../services/utils.js';
import downloadAlbum from '../services/album-downloader.js';
import downloadTrack from '../services/track-downloader.js';

export type DownloadType = 'ALBUM' | 'TRACK';

const downloaders = {
    TRACK: downloadTrack,
    ALBUM: downloadAlbum,
}

export async function handleDownload(res: http.ServerResponse, type: DownloadType, id: number): Promise<void> {
    const tmp = await mkdtemp(path.join(tmpdir(), 'tidal-dl-')); 
    const cleanup = () => void rm(tmp, { recursive: true, force: true }).catch(() => {});
    res.once('close', cleanup);

    const title = await getTitle(type, id);
    const trackCount = await getTrackCount(type, id);
    
    res.writeHead(200, {
        'Content-Type': 'application/zip',
        'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent(title)}.zip`,
        'Track-Count': String(trackCount),
    });
    res.flushHeaders();

    const zip = new ZipFile();

    pipeline(zip.outputStream, res, (err) => {
        if (err) console.error('Download stream failed:', err);
    });

    try {
        await downloaders[type](id, tmp, (file) => {
            zip.addFile(file.source , file.archivePath, {compress: false});
        });
        zip.end();
    } catch {
        res.destroy();
    }
}
