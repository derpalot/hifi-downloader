import http from 'http';
import path from 'path';
import { tmpdir } from 'os';
import { config } from './config.js';
import { mkdtemp, rm } from 'fs/promises';
import { downloadAlbum, downloadTrack, testConnection, zipDownloads } from './services/index.js';

const server = http.createServer(async (req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    const pathname = url.pathname;
    const trackMatch = pathname.match(/^\/download\/track\/(\d+)$/);
    const albumMatch = pathname.match(/^\/download\/album\/(\d+)$/);
    const tmp = await mkdtemp(path.join(tmpdir(), 'tidal-dl-')); 
    console.log(`GET ${pathname}`);

    if (pathname === '/') {
        res.setHeader('Content-Type', 'text/plain');
        try {
            const conn = await testConnection();
            res.statusCode = 200;
            res.end(`Hifi Tidal API connection successful at ${conn}`);
        } catch {
            res.statusCode = 503;
            res.end(`Hifi Tidal API connection unreachable`);
        }
    } else if (pathname === '/search') {
        //TODO
    } else if (trackMatch) {
        const id = Number(trackMatch[1]);
        const files = await downloadTrack(id, tmp);
        const zip = zipDownloads(files);
        res.statusCode = 200;
        res.setHeader("Content-type", "application/zip");
        res.setHeader("Content-Disposition", 'attachment; filename="download.zip"');
        zip.outputStream.pipe(res);
        zip.end();
    } else if (albumMatch) {
        const id = Number(albumMatch[1]);
        const files = await downloadAlbum(id, tmp);
        const zip = zipDownloads(files);
        res.statusCode = 200;
        res.setHeader("Content-type", "application/zip");
        res.setHeader("Content-Disposition", 'attachment; filename="download.zip"');
        zip.outputStream.pipe(res);
        zip.end();
    } else {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Page Not Found');
    }
        res.on("close", () => {
            rm(tmp, { recursive: true, force: true });
        });
});

async function start() {
    server.listen(config.port, config.host, () => {
        console.log(`Server running at http://${config.host}:${config.port}/`);
    });
}

start();
