import { Button, Window, WindowHeader, WindowContent } from 'react95';
import { useWindow } from '../components/window-manager.js';
import { draggable } from '../services/draggable.js';
import { type Status, statusStyle } from '../components/status.js';

interface StatusProp {
    type: Status;
    message: string;
}

export function StatusWindow({type, message}: StatusProp) {
    const style = statusStyle[type];
    const { close, zIndex, active, focus } = useWindow();

    return (
        <div style={{ zIndex }} onPointerDownCapture={focus} className="absolute top-1/2 left-1/2 w-120 -translate-x-1/2 -translate-y-1/2">
            <Window className="h-3/4 w-full flex items-center">
                <WindowHeader {...draggable} active={active}>
                    <span>{style.title}</span>
                </WindowHeader>
                <div className="flex flex-col items-center justify-center gap-2 h-full">
                <WindowContent className="flex items-center">
                    {style.icon}
                    <p className="!pl-3">{message}</p>
                </WindowContent>
                { style.closeable &&
                    <Button onClick={close}>
                        <span>OK</span>
                    </Button>
                }
                </div>
            </Window>
        </div>
    )
}
