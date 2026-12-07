import path from 'path';
import config from '../config.js';
import { open } from 'fs/promises';
import { parse } from 'mpd-parser';
import { fetchTrackManifest } from './tidal-api.js';
import type { AudioTrack, Playlist, Segment } from '../types/playback.js';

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
    if (!first) throw new Error(`No segments found in MPD for ${path.basename(dest)}`);

    const urls = [first.map.resolvedUri, ...segments.map((s) => s.resolvedUri)];
    const file = await open(dest, 'w');
    try {
        for (const url of urls) {
            await file.appendFile(await downloadSeg(url));
        }
    } catch (err) {
        throw new Error(`Could not download file ${path.basename(dest)}`, { cause: err });
    } finally {
        await file.close();
    }
    return dest;
}

function getTrackPlaylist(playlists: Playlist[]): Playlist {
    const playlist = playlists
                        .filter((p) => p.attributes.CODECS.toUpperCase().includes(config.formats))
                        .sort((a,b) => a.attributes.BANDWIDTH - b.attributes.BANDWIDTH);
    const source = playlist[0];
    if (!source) throw new Error('No track playlist available');
    return source;
}

async function getAudioTrack(id: number): Promise<AudioTrack>{
    const manifest = await fetchTrackManifest(id);

    if (!manifest.attributes.formats.some(format => config.formats.includes(format))) {
        throw new Error('The requested codec is not available.');
    }

    const res = await fetch(manifest.attributes.uri, {
        signal: AbortSignal.timeout(config.timeout)
    });
    if (!res.ok) throw new Error(`Unable to retrieve ${id} mpd: ${res.status} - ${res.statusText}`);

    const mpd = await res.text();
    const [ track ] = Object.values(parse(mpd).mediaGroups.AUDIO.audio) as AudioTrack[];
    if (!track) throw new Error(`No audio track found in manifest for track ${id}`);
    return track
}

async function downloadTrack(
    id: number,
    dir: string,
): Promise<string> {
    const track = await getAudioTrack(id);
    const source = getTrackPlaylist(track.playlists);
    const dest = await fetchTrack(source.segments, path.join(dir, `${id}.mp4`));
    return dest;
}

export default downloadTrack;
