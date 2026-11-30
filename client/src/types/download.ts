export type DownloadType = 'TRACK' | 'ALBUM';

export interface DownloadInfo {
    id: number;
    title: string;
    received: number;
    total: number;
}
