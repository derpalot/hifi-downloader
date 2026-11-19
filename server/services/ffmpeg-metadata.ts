import ffmpeg from 'ffmpeg';
import path from 'path';
import sanitize from 'sanitize-filename';
import config from '../config.js';
import { writeFile } from 'fs/promises';
import { fetchLyrics, fetchCoverArt, fetchTrackInfo } from './tidal-api.js';
import type { Video } from 'ffmpeg';
import type { Track, ZipEntry } from '../types/index.js';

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

async function fetchInfo(id: number): Promise<Track> {
    const info = await fetchTrackInfo(id);
    return info;
}

function embedCover(track: Video, source: string | null): void {
    if (!source) return;
    track
        .addInput(source)
        .addCommand('-map', '0:a')
        .addCommand('-map', '1:v')
        .addCommand('-disposition:v', 'attached_pic')
}

function remuxAudio(track: Video): void {
    track.setAudioCodec('copy')
}

function tagAudio(track: Video, info: Track): void {
    const artists = info.artists.map((a) => a.name).join('\\\\');
    const [ release ] = info.streamStartDate.split('T');
    track
        .setMetadata({
            title:          `${info.title}`,
            album:          `${info.album.title}`,
            year:           `${release}`,
            artist:         `${artists}`,
            album_artist:   `${info.artist.name}`,
            disc:           `${info.volumeNumber}`,
            track:          `${info.trackNumber}`,
        })
        .addCommand('-c', 'copy');
}

async function addMetadata(source: string, id: number, dir: string): Promise<ZipEntry[]> {
    const res: ZipEntry[] = [];
    const track = await ffmpeg(source);
    const [info, coverFile] = await Promise.all([fetchInfo(id), downloadCover(id, dir)]);
    const title = sanitize(info.title);
    const lyricsFile = await downloadLyrics(id, path.join(dir, `${id}.lrc`));
        
    remuxAudio(track); 
    tagAudio(track, info);
    embedCover(track, coverFile);

    const dest = path.join(dir, `${id}.flac`);
    await track.save(dest);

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
