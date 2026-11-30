import type { DownloadType } from '../types/download.js';

function download(type: DownloadType, id: number) {
    const a = document.createElement('a');
    a.href = `/download/${type}/${id}`;
    a.download = '';
    document.body.appendChild(a);
    a.click();
    a.remove();
}

export default download;
