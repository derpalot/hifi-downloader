import yazl from 'yazl';
import { stat } from 'fs/promises';
import type { ZipFile } from 'yazl';
import type { ZipEntry } from '../types/index.js';

export function zipDownloads(files: ZipEntry[]): ZipFile {
    const zip = new yazl.ZipFile();
    for (const file of files) {
        zip.addFile(file.source, file.archivePath, { compress: false });
    }
    zip.end();
    return zip;
}

export async function getSize(files: ZipEntry[]): Promise<number> {
    let total = 0;    
    for (const file of files) {
        const stats = await stat(file.source)
        total += stats.size
    }
    return total;
}
