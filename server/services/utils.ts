import yazl from 'yazl';
import type { ZipFile } from 'yazl';
import type { ZipEntry } from '../types/index.js';

export function zipDownloads(files: ZipEntry[]): ZipFile {
    const zip = new yazl.ZipFile();
    for (const file of files) {
        zip.addFile(file.source, file.archivePath, { compress: false });
    }
    return zip;
}
