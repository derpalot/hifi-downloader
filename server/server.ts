import http from 'http';
import config from './config.js';
import { fetchAlbum, fetchArtist } from './services/tidal-api.js';
import handleAvailable from './handlers/available.js';
import { type SearchType, handleSearch } from './handlers/search.js';
import { type DownloadType, handleDownload} from './handlers/download.js';

const server = http.createServer(async (req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    const params = url.searchParams;
    const pathname = url.pathname;
    const download = pathname.match(/^\/download\/(TRACK|ALBUM)\/(\d+)$/);
    const artist = pathname.match(/^\/artist\/(\d+)$/);
    const album = pathname.match(/^\/album\/(\d+)$/);

    res.on('close', () => {
        console.log(`${req.method} ${req.url} ${res.statusCode}`);
    });

    if (pathname === '/' && req.method === 'GET') {
        res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify({
                name: "hifi-downloader-api",
                status: "ok",
                version: "1.0.0",
            }));

    } else if (pathname === '/search' && req.method === 'GET') {
        const search = params.get('q');
        const limit = Number(params.get('limit'));
        const offset = Number(params.get('offset'));
        const type = params.get('type') as SearchType;
        handleSearch(res, search, type, limit, offset);

    } else if (download) {
        const id = Number(download[2]);
        const type = download[1] as DownloadType;
        if (req.method === 'HEAD') handleAvailable(res, type, id);
        else if (req.method === 'GET') handleDownload(res, type, id);

    } else if (artist && req.method === 'GET') {
        const id = Number(artist[1]);
        try {
            const response = await fetchArtist(id);
            res.writeHead(200, {'Content-Type': 'application/json'});
            res.end(JSON.stringify(response));
        } catch (err) {
            res.writeHead(502, {'Content-Type': 'application/json'});
            res.end(JSON.stringify(err));
        }

    } else if (album && req.method === 'GET') {
        const id = Number(album[1]);
        try {
            const response = await fetchAlbum(id);
            res.writeHead(200, {'Content-Type': 'application/json'});
            res.end(JSON.stringify(response));
        } catch (err) {
            res.writeHead(502, {'Content-Type': 'application/json'});
            res.end(JSON.stringify(err));
        }

    } else {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'application/json');
        res.end({ error: 'Page Not Found'});
    }
});

server.listen(config.port, config.host, () => {
    console.log(`Server running at http://${config.host}:${config.port}/`);
});
