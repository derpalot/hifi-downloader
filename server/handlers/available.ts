import http from 'http';
import { getAvailable } from '../services/utils.js';
import type { DownloadType } from './download.js';

async function handleAvailable(
    res: http.ServerResponse,
    type: DownloadType,
    id: number
): Promise<void> {
    try {
        res.statusCode = (await getAvailable(type, id)) ? 200 : 404;
    } catch {
        res.statusCode = 500;
    }
    res.end();
}

export default handleAvailable;
