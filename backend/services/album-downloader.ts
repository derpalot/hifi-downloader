import AdmZip from "adm-zip";
import path from "path";
import sanitize from "sanitize-filename";
import { mkdir, rename, rm } from "fs/promises";
import { config } from "../config.js";
import { downloadTrack } from "./track-downloader.js";
import { getAlbum } from "./tidal-api.js";
import type { Track,TrackResult } from "../types/music.js";

async function moveTrackIntoAlbum(info: Track, result: TrackResult, albumDir: string) {
    const base = `${String(info.trackNumber).padStart(2, '0')}. ${sanitize(info.title)}`;
    await rename(result.trackPath, path.join(albumDir, `${base}.flac`));
    if (result.lyricsPath) {
        await rename(result.lyricsPath, path.join(albumDir, `${base}.lrc`));
    }
}

async function zipAlbum(dir: string, title: string): Promise<string>{
    const zip = new AdmZip();
    zip.addLocalFolder(`${dir}`, `${title}`);
    await zip.writeZipPromise(`${dir}.zip`);
    return `${dir}.zip`;
}

export async function downloadAlbum(id: number): Promise<string> {
    const album = await getAlbum(id);
    const title = sanitize(album.title);
    const dir = path.join(config.downloadDir, title);
    await mkdir(dir);
    for (const { item: track } of album.items) {
        try {
            const result = await downloadTrack(track.id);
            await moveTrackIntoAlbum(track, result, dir);
        } catch (err) {
            throw new Error(`Could not download track ${track.id}`, { cause: err } );
        }
    }
    const zipPath = await zipAlbum(dir, title);
    await rm(dir, { recursive: true, force: true });
    return zipPath;
}

downloadAlbum(420333622);
