import downloadTrack from './track-downloader.js';
import addMetaData from './ffmpeg-metadata.js';
import type { ZipEntry } from '../types/download.js';

async function assembleTrack(
    id: number,
    dir: string,
    releaseDate: string,
    onFile?: (file: ZipEntry) => void
): Promise<ZipEntry[]> {
    const track = await downloadTrack(id, dir);
    const result = await addMetaData(track, id, dir, releaseDate);
    for (const item of result) {
        onFile?.({source: item.source,  archivePath: item.archivePath});
    }
    return result;
}

export default assembleTrack;
