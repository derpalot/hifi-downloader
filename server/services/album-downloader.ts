import path from 'path';
import downloadTrack from './track-downloader.js';
import { fetchAlbum } from './tidal-api.js';
import type { ZipEntry } from '../types/download.js';

async function downloadAlbum(
    id: number,
    dir: string,
    onFile: (file:ZipEntry) => void
): Promise<void> {
    const album = await fetchAlbum(id);
    for (const { item: track } of album.items) {
        let zipPath = `${album.title}/`;
        try {
            if (album.numberOfVolumes > 1) {
                zipPath += `Disc ${track.volumeNumber}/`
            }
            for (const file of await downloadTrack(track.id, dir)) {
                file.archivePath = zipPath + `${String(track.trackNumber).padStart(2, '0')}. ` 
                                            + path.basename(file.archivePath) 
                onFile({source: file.source,  archivePath: file.archivePath});
            }
        } catch (err) {
            throw new Error(`Could not download track ${track.id}`, { cause: err } );
        }
    }
}

export default downloadAlbum;
