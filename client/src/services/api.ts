import { PAGE_SIZE } from '../config.js';
import type { SearchType, DownloadType } from '../types/api.js';

export const search = async (query: string, type: SearchType, offset: number = 0) => {
    const res = await fetch(`/search?q=${encodeURIComponent(query)}&type=${type}&limit=${PAGE_SIZE}&offset=${offset}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
    return res.json();
};

export const download = async (id: number, type: DownloadType) => {
    const response = await fetch(`/download/${type}/${id}`);
    const data = await response.json(); 
    return data.results;
};
