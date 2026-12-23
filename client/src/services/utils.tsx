import type { Artist } from '../types/api.js';
import { useEffect, useRef } from 'react';
import MissingFile from '../assets/missing.svg';

export type imageSize = 80 | 160 | 240 | 320 | 640;

export const getTrackArtists = (artists: Artist[]): string =>
    artists.map((a) => a.name).join(', ');

function coverUrl(id: string, size: imageSize): string {
    return `https://resources.tidal.com/images/${id.replaceAll('-','/')}/${size}x${size}.jpg`;
}

export function formatDuration(time: number): string {
    const minutes = Math.floor(time/60);
    const seconds = time%60;
    return `${minutes}:${String(seconds).padStart(2, '0')}`
}

export function PixelatedImage({id, input = 80, output = input}: {id: string, input?: imageSize, output?: number}) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!id || !canvas || !ctx) return;

        const img = new Image();
        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;

            const scale = 0.22;
            const w = Math.max(1, Math.round(img.width * scale));
            const h = Math.max(1, Math.round(img.height * scale));

            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(img, 0, 0, w, h);
            ctx.drawImage(canvas, 0, 0, w, h, 0, 0, img.width, img.height);
        };
        img.src = coverUrl(id, input);

        return () => { img.onload = null; };
    }, [id, input]);

    if (!id) {
        return <img src={MissingFile} alt="Missing artwork" style={{width: output, height: output}} />;
    }

    return <canvas ref={canvasRef} style={{width: output, height: output}}/>;
}
