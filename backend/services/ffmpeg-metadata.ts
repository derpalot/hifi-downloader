import ffmpeg from "ffmpeg";
import axios from "axios";
import { config } from "../config.js";
import { rm, rename, writeFile } from "fs/promises";
import { getLyrics, getCoverArt, getTrackInfo } from "./tidal-api.js";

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
    const coverLoc = `${config.downloadDir}/cover.jpg`;
    if (!cover) {
        throw new Error("Cover Art Not available");
    }
    const image = await axios.get<ArrayBuffer>(cover["640"], {
        responseType: "arraybuffer",
    });
    await writeFile(coverLoc, Buffer.from(image.data));
    const track = await ffmpeg(dest);
    const tmp = `${dest}.tmp.flac`;
    track
        .addInput(coverLoc)
        .addCommand("-map", "0:a")
        .addCommand("-map", "1:v")
        .addCommand("-c", "copy")
        .addCommand("-disposition:v", "attached_pic")
    await track.save(tmp);
    rename(tmp, dest);
    rm(coverLoc);
}

async function remuxAudio(dest: string): Promise<string> {
    const newDest = dest.replace("mp4", "flac");
    const track = await ffmpeg(dest);
    await track 
            .setAudioCodec("copy")
            .save(newDest);
    return newDest;
}

async function tagAudio(dest: string, id: number): Promise<string> {
    const info = await getTrackInfo(id);
    const track = await ffmpeg(`${dest}`);
    const artists = info.artists.map((a) => a.name).join("\\\\");
    const [ release ] = info.streamStartDate.split("T");
    const fileName = `${config.downloadDir}/${info.title}.flac`; 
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
    await track.save(fileName);
    return fileName;
}

export async function addMetadata(dest: string, id: number): Promise<string> {
    const outputPath = await remuxAudio(dest);
    const songPath = await tagAudio(outputPath, id)
    rm(dest);
    rm(outputPath);
    await addCoverArt(songPath, id);
    downloadLyrics(songPath.replace("flac", "lrc"), id);
    return songPath;
}
