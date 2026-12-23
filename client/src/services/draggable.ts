import type { PointerEvent } from 'react';
 
let lastX = 0;
let lastY = 0;
 
export const draggable = {
    style: { cursor: 'move', touchAction: 'none' },
 
    onPointerDown(e: PointerEvent<HTMLElement>) {
        if (e.button !== 0 || (e.target as HTMLElement).closest('button')) return;
        e.preventDefault();
        e.currentTarget.setPointerCapture(e.pointerId);
        lastX = e.clientX;
        lastY = e.clientY;
    },
 
    onPointerMove(e: PointerEvent<HTMLElement>) {
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
        const win = e.currentTarget.parentElement!.parentElement!;
        const { m41: x, m42: y } = new DOMMatrix(win.style.transform || 'none');
 
        const bar = e.currentTarget.getBoundingClientRect();
        const { clientWidth, clientHeight } = document.documentElement;
        const dx = Math.min(Math.max(e.clientX - lastX, -bar.left), clientWidth - bar.right);
        const dy = Math.min(Math.max(e.clientY - lastY, -bar.top), clientHeight - bar.bottom);
 
        win.style.transform = `translate(${x + dx}px, ${y + dy}px)`;
        lastX += dx;
        lastY += dy;
    },
};
 
