import http from 'http';
import { getAvailable } from '../services/utils.js';
import type { DownloadType } from './download.js';

async function handleAvailable(
    res: http.ServerResponse,
    type: DownloadType,
    id: number
): Promise<void> {
    try {
        const available = await getAvailable(type, id);

        res.statusCode = available ? 200 : 404;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ available }));
    } catch (err) {
        console.error('handleAvailable failed:', err);
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: 'Internal Server Error' }));
    }
}

export default handleAvailable;
