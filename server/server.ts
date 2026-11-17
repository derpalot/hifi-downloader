import http from 'http';
import { config } from './config.js';
import { handleDownload, handleSearch } from './handlers/index.js';
import { testConnection } from './services/index.js';
import type { DownloadType, SearchType } from './handlers/index.js';

const server = http.createServer(async (req, res) => {

    const url = new URL(req.url ?? '/', 'http://localhost');
    const params = url.searchParams;
    const pathname = url.pathname;
    const match = pathname.match(/^\/download\/(track|album)\/(\d+)$/);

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
        const type = params.get('type') as SearchType;
        await handleSearch(res, search, type);
    } else if (match && req.method === 'GET') {
        const id = Number(match[2]);
        const type = match[1] as DownloadType;
        await handleDownload(res, type, id);
    } else {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Page Not Found');
    }
    res.on('close', () => {
        console.log(`${req.method} ${req.url} ${res.statusCode}`);
    });
});

function start() {
    server.listen(config.port, config.host, () => {
        console.log(`Server running at http://${config.host}:${config.port}/`);
    });
}

start();
