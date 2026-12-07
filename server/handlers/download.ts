import http from 'http';
import path from 'path';
import { ZipFile } from 'yazl';
import { tmpdir } from 'os';
import { pipeline } from 'stream';
import { mkdtemp, rm } from 'fs/promises';
import { getTitle, getReleaseDate } from '../services/utils.js';
import assembleAlbum from '../services/assemble-album.js';
import assembleTrack from '../services/assemble-track.js';
import type { ZipEntry } from '../types/download.js';

export type DownloadType = 'ALBUM' | 'TRACK';

export async function handleDownload(
    res: http.ServerResponse, 
    type: DownloadType, 
    id: number
): Promise<void> {
    let title;
    try {
        title = await getTitle(type, id);
    } catch (err) {
        console.error('Cannot get title of id', id, err);
        res.writeHead(400, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({err: 'Invalid Id'}));
        return;
    }

    const tmp = await mkdtemp(path.join(tmpdir(), 'tidal-dl-')); 
    const cleanup = () => void rm(tmp, { recursive: true, force: true }).catch(() => {});
    res.once('close', cleanup);

    res.writeHead(200, {
        'Content-Type': 'application/zip',
        'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent(title)}.zip`,
    });
    res.flushHeaders();

    const zip = new ZipFile();

    pipeline(zip.outputStream, res, (err) => {
        if (err) console.error('Download stream failed:', err);
    });

    try {
        const onFile = (file: ZipEntry) => {
            zip.addFile(file.source , file.archivePath, {compress: false});
        };

        if (type == 'ALBUM') {
            await assembleAlbum(id, tmp, onFile);
        } else if (type == 'TRACK') {
            const date = await getReleaseDate(id);
            await assembleTrack(id, tmp, date, onFile);
        } else {
            throw new Error('Invalide Download Type');
        }
        zip.end();
    } catch {
        res.destroy();
    }
}
