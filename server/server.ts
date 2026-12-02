import http from 'http';
import config from './config.js';
import { testConnection } from './services/tidal-api.js';
import handleAvailable from './handlers/available.js';
import { type SearchType, handleSearch } from './handlers/search.js';
import { type DownloadType, handleDownload} from './handlers/download.js';

const server = http.createServer(async (req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    const params = url.searchParams;
    const pathname = url.pathname;
    const download = pathname.match(/^\/download\/(TRACK|ALBUM)\/(\d+)$/);
    const artist = pathname.match(/^\/artist\/(\d+)$/);

    res.on('close', () => {
        console.log(`${req.method} ${req.url} ${res.statusCode}`);
    });

    if (pathname === '/' && req.method === 'GET') {
        res.setHeader('Content-Type', 'text/plain');
        try {
            const conn = await testConnection();
            res.statusCode = 200;
            res.end(`Hifi Tidal API connection successful at ${conn}`);
        } catch {
            res.statusCode = 503;
            res.end(`Hifi Tidal API connection unreachable`);
        }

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
        const search = params.get('q');
        const limit = Number(params.get('limit'));
        const offset = Number(params.get('offset'));
        const type = params.get('type') as SearchType;
        handleSearch(res, search, type, limit, offset);

    } else {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Page Not Found');
    }
});

server.listen(config.port, config.host, () => {
    console.log(`Server running at http://${config.host}:${config.port}/`);
});
