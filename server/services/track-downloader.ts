import path from 'path';
import config from '../config.js';
import { open } from 'fs/promises';
import { parse } from 'mpd-parser';
import { fetchTrackManifest } from './tidal-api.js';
import addMetadata from './ffmpeg-metadata.js';
import type { AudioTrack, Playlist, Segment, ZipEntry } from '../types/index.js';

async function downloadSeg(url: string): Promise<Buffer> {
    const res = await fetch(url, {
        signal: AbortSignal.timeout(config.timeout)
    });

    if(!res.ok) {
        throw new Error(`Unable to download track segment: ${res.status} - ${res.statusText}`);
    }

    return Buffer.from(await res.arrayBuffer());
}

async function fetchTrack(segments: Segment[], dest: string): Promise<string> {
    const first = segments[0];
    if (!first) {
        throw new Error(`No segments available found in MPD for file ${path.basename(dest)}`);
    }
    const urls = [first.map.resolvedUri, ...segments.map((s) => s.resolvedUri)];
    const file = await open(dest, 'w');
    try {
        for (const url of urls) {
            await file.appendFile(await downloadSeg(url));
        }
    } catch (err) {
        throw new Error(`Could not download file ${path.basename(dest)}`, { cause: err });
    } finally {
        await file.close()
    }
    return dest;
}

function getTrackPlaylist(playlists: Playlist[]): Playlist {
    const playlist = playlists
                        .filter((p) => p.attributes.CODECS.toLowerCase().includes('flac'))
                        .sort((a,b) => a.attributes.BANDWIDTH - b.attributes.BANDWIDTH);
    const source = playlist[0];
    if (!source) {
        throw new Error('No track playlist available');
    }
    return source;
}

function checkCodec(formats: string[]): void {
    const availCodec = formats.filter((f) => f.toLowerCase().includes('flac'));
    if (availCodec.length === 0) {
        throw new Error('No flac codec available for track');
    }
}

async function downloadTrack(id: number, dir: string): Promise<ZipEntry[]> {
    const manifest = await fetchTrackManifest(id);
    const attributes = manifest.attributes;
    checkCodec(attributes.formats);

    const res = await fetch(attributes.uri, {
        signal: AbortSignal.timeout(config.timeout)
    });

    if (!res.ok) {
        throw new Error(`Unable to retrieve ${id} mpd: ${res.status} - ${res.statusText}`);
    }
    const mpd = await res.text()
    const [ track ] = Object.values(parse(mpd).mediaGroups.AUDIO.audio) as AudioTrack[];

    if (!track) {
        throw new Error(`No audio track found in manifest for track ${id}`);
    }
const fileName = path.basename(files[0], path.extname(files[0]));
    const source = getTrackPlaylist(track.playlists);
    const dest = await fetchTrack(source.segments, path.join(dir, `${id}.mp4`));
    return addMetadata(dest, id, dir);
}

export default downloadTrack;
