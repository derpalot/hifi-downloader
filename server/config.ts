import path from 'path';

const config = {
    tidalAPI: process.env.TIDAL_API ?? 'http://localhost:8000', 
    downloadDir: path.resolve(process.env.DOWNLOAD_DIR ?? path.join(import.meta.dirname, 'downloads')),
    host: process.env.HOST ?? '127.0.0.1', 
    port: Number(process.env.PORT ?? 3000),
    queue_timeout: 300000,
    timeout: 10000,
    limit: 20,
    formats: 'FLAC',
    quality: 'LOSSLESS',
} as const;

export default config;
