import path from 'path';
import sanitize from 'sanitize-filename';
import config from '../config.js';
import { readFile, writeFile } from 'fs/promises';
import { fetchLyrics, fetchCoverArt, fetchTrackInfo } from './tidal-api.js';
import type { Track } from '../types/music.js';
import type { ZipEntry } from '../types/download.js';
import {
    ALL_FORMATS, Conversion, FilePathSource, FilePathTarget,
    FlacOutputFormat, Input, Output,
} from 'mediabunny';

async function downloadLyrics(id: number, dest: string): Promise<string | null> {
    const response = await fetchLyrics(id);
    const subtitles = response?.subtitles;
    if (!subtitles) return null;
    await writeFile(dest, subtitles);
    return dest;
}

async function downloadCover(id: number, dir: string): Promise<string | null> {
    const dest = path.join(dir, `${id}.jpg`);
    const cover = (await fetchCoverArt(id))[0];
    if (!cover) return null;
    const res = await fetch(cover['640'], {
        signal: AbortSignal.timeout(config.timeout) });
    if(!res.ok) return null;
    await writeFile(dest, Buffer.from(await res.arrayBuffer()));
    return dest;
}

async function writeFlac(
    source: string, dest: string, info: Track,
    cover: string | null, release?: string,
): Promise<void> {
    const input = new Input({ formats: ALL_FORMATS, source: new FilePathSource(source) });
    const output = new Output({ format: new FlacOutputFormat(), target: new FilePathTarget(dest) });
    const date = release ?? info.streamStartDate?.split('T')[0];

    const conversion = await Conversion.init({
        input,
        output,
        video: { discard: true },
        tags: {
            title: info.title,
            album: info.album.title,
            artist: info.artists.map((a) => a.name).join('; '),
            albumArtist: info.artist.name,
            trackNumber: info.trackNumber,
            discNumber: info.volumeNumber,
            ...(date && { date: new Date(date) }),
            ...(cover && {
                images: [{
                    data: new Uint8Array(await readFile(cover)),
                    mimeType: 'image/jpeg',
                    kind: 'coverFront' as const,
                }],
            }),
        },
    });

    if (!conversion.isValid) throw new Error('Cannot convert this file to FLAC');
    await conversion.execute();
}

async function addMetadata(
    source: string, id: number, dir: string, date?: string,
): Promise<ZipEntry[]> {
    const res: ZipEntry[] = [];
    const dest = path.join(dir, `${id}.flac`);
    const [info, coverFile, lyricsFile] = await Promise.all([
            fetchTrackInfo(id),
            downloadCover(id, dir),
            downloadLyrics(id, path.join(dir, `${id}.lrc`))]);
    await writeFlac(source, dest, info, coverFile, date);

    const title = sanitize(info.title) || String(id);

    res.push({
        source: dest,
        archivePath: `${title}/${title}.flac`
    });
    if (lyricsFile) res.push({ 
        source: lyricsFile,
        archivePath: `${title}/${title}.lrc`
    });
    return res;
}

export default addMetadata;
