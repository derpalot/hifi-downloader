import axios from "axios";
import path from "path";
import { access, appendFile, mkdir, rename, rm } from "fs/promises";
import { parse } from "mpd-parser";
import { config } from "../config.js";
import { getTrackManifest } from "./tidal-api.js";
import { addMetadata } from "./ffmpeg-metadata.js";
import type { AudioTrack, Playlist, Segment } from "../types/playback.js";
import type { TrackResult } from "../types/music.js";

// this needs to be on startup not on track download
async function checkDownloadDir() {
    try {
        await access(`${config.downloadDir}`);
    } catch (error) {
        await mkdir(`${config.downloadDir}`);
    }
}

async function downloadSeg(url: string, dest: string): Promise<void> {
    const res = await axios.get(url, {
        responseType: "arraybuffer",
        timeout: 10000,
    });
    await appendFile(`${dest}`, res.data)
}

async function fetchTrack(segments: Segment[], id: number): Promise<string> {
    const init = segments[0]
    if (!init) {
        throw new Error(`No segments available found in MPD for track ${id}`);
    }

    const media = segments.map((s) => s.resolvedUri);
    const tmp = path.join(config.downloadDir, `${id}.part`);
    const dest = path.join(config.downloadDir, `${id}.mp4`);

    try {
        await downloadSeg(init.map.resolvedUri, tmp);
        for (const seg of media) {
            await downloadSeg(seg, tmp);
        }
        await rename(tmp, dest);
    } catch (err) {
        await rm(tmp, { force: true });
        throw new Error(`Could not download track ${id}`, { cause: err });
    }
    return dest
}

function getTrackPlaylist(playlists: Playlist[]): Playlist {
    const playlist = playlists
                        .filter((p) => p.attributes.CODECS.toLowerCase().includes("flac"))
                        .sort((a,b) => a.attributes.BANDWIDTH - b.attributes.BANDWIDTH);
    const source = playlist[0];
    if (!source) {
        throw new Error("No track playlist available");
    }
    return source;
}

function checkCodec(formats: string[]): void {
    const availCodec = formats.filter((f) => f.toLowerCase().includes("flac"));
    if (availCodec.length == 0) {
        throw new Error("No flac codec available for track");
    }
}

export async function downloadTrack(id: number): Promise<TrackResult> {
    await checkDownloadDir();
    const manifest = await getTrackManifest(id);
    const attributes = manifest.attributes;
    checkCodec(attributes.formats);
    const { data: mpd } = await axios.get(attributes.uri);
    const [ track ] = Object.values(parse(mpd).mediaGroups.AUDIO.audio) as AudioTrack[];
    if (!track) {
        throw new Error(`No audio track found in manifest for track ${id}`);
    }
    const source = getTrackPlaylist(track.playlists);
    const dest = await fetchTrack(source.segments, id);
    return await addMetadata(dest, id);
}
