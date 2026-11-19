import path from 'path';
import downloadTrack from './track-downloader.js';
import { fetchAlbum } from './tidal-api.js';
import type { ZipEntry } from '../types/index.js';

async function downloadAlbum(id: number, dir: string): Promise<ZipEntry[]> {
    const album = await fetchAlbum(id);
    const albumFiles: ZipEntry[] = [];
    for (const { item: track } of album.items) {
        let zipPath = `${album.title}/`;
        try {
            if (album.numberOfVolumes > 1) {
                zipPath += `Disc ${track.volumeNumber}/`
            }
            for (const file of await downloadTrack(track.id, dir)) {
                file.archivePath = zipPath + `${String(track.trackNumber).padStart(2, '0')}. ` + path.basename(file.archivePath) 
                albumFiles.push(file);
            }
        } catch (err) {
            throw new Error(`Could not download track ${track.id}`, { cause: err } );
        }
    }
    return albumFiles;
}

export default downloadAlbum;
