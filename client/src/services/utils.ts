type imageSize = 80 | 160 | 240 | 320 | 640;

export function coverUrl(id: string, size: imageSize): string {
    return `https://resources.tidal.com/images/${id.replaceAll('-','/')}/${size}x${size}.jpg`;
}

export function formatDuration(time: number): string {
    const minutes = Math.floor(time/60);
    const seconds = time%60;
    return `${minutes}:${String(seconds).padStart(2, '0')}`
}
