import ffmpeg from "ffmpeg";
import axios from "axios";
import path from "path";
import sanitize from "sanitize-filename";
import { config } from "../config.js";
import { rm, rename, writeFile } from "fs/promises";
import { getLyrics, getCoverArt, getTrackInfo } from "./tidal-api.js";
import type { TrackResult } from "../types/music.js";

async function downloadLyrics(dest: string, id: number): Promise<boolean> {
    const response = await getLyrics(id);
    const subtitles = response?.subtitles;
    if (!subtitles) { return false }
    await writeFile(dest, response.subtitles);
    return true;
}

async function addCoverArt(dest: string, id: number): Promise<void> {
    const response = await getCoverArt(id);
    const cover = response[0];
    const coverPath = path.join(config.downloadDir, "cover.jpg");
    if (!cover) {
        throw new Error("Cover Art Not available");
    }
    const image = await axios.get<ArrayBuffer>(cover["640"], {
        responseType: "arraybuffer",
    });
    await writeFile(coverPath, Buffer.from(image.data));
    const track = await ffmpeg(dest);
    const tmp = `${dest}.tmp.flac`;
    track
        .addInput(coverPath)
        .addCommand("-map", "0:a")
        .addCommand("-map", "1:v")
        .addCommand("-c", "copy")
        .addCommand("-disposition:v", "attached_pic")
    await track.save(tmp);
    await rename(tmp, dest);
    await rm(coverPath);
}

async function remuxAudio(dest: string): Promise<string> {
    const ext = path.extname(dest);
    const newPath = ext.slice(0, dest.length - ext.length) + ".flac";
    const track = await ffmpeg(dest);
    await track 
            .setAudioCodec("copy")
            .save(newPath);
    return newPath;
}

async function tagAudio(dest: string, id: number): Promise<string> {
    const info = await getTrackInfo(id);
    const track = await ffmpeg(`${dest}`);
    const artists = info.artists.map((a) => a.name).join("\\\\");
    const [ release ] = info.streamStartDate.split("T");
    const fileName = path.join(config.downloadDir, `${sanitize(info.title)}.flac`); 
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
        .addCommand("-c", "copy");
    await track.save(fileName);
    return fileName;
}

export async function addMetadata(dest: string, id: number): Promise<TrackResult> {
    const outputPath = await remuxAudio(dest);
    const trackPath = await tagAudio(outputPath, id)
    await addCoverArt(trackPath, id);
    const ext = path.extname(trackPath);
    const lrcPath = ext.slice(0, trackPath.length - ext.length) + ".lrc";
    const lyricsSaved = await downloadLyrics(lrcPath, id);
    await rm(dest);
    await rm(outputPath);
    return { trackPath: trackPath, lyricsPath: lyricsSaved ? lrcPath : null };
}
