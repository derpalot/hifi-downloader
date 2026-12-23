import { Button, Window, WindowHeader, WindowContent } from 'react95';
import { draggable } from '../services/draggable.js';
import { type Status, statusStyle } from '../components/status.js';

interface StatusProp {
    type: Status;
    message: string;
    onClose?: () => void;
}

export function StatusWindow({type, message, onClose}: StatusProp) {
    const style = statusStyle[type];

    return (
        <dialog open className="absolute top-1/2 left-1/2 z-10 w-120 -translate-x-1/2 -translate-y-1/2">
            <Window className="h-3/4 w-full flex items-center">
                <WindowHeader {...draggable} active>
                    <span>{style.title}</span>
                </WindowHeader>
                <div className="flex flex-col items-center justify-center gap-2 h-full">
                <WindowContent className="flex items-center">
                    {style.icon}
                    <p className="!pl-3">{message}</p>
                </WindowContent>
                { style.closeable &&
                    <Button onClick={onClose}>
                        <span>OK</span>
                    </Button>
                }
                </div>
            </Window>
        </dialog>
    )
}
