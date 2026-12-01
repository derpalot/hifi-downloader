import warning from '../assets/warning.svg';
import success from '../assets/success.svg';
import type { Status } from '../types/search.js';
import { Button, Hourglass, Window, WindowHeader, WindowContent } from 'react95';

interface StatusProp {
    type: Status;
    message: string;
    onClose?: () => void;
}

const statusStyle = {
  success: { title: "Success",  closeable: true,    icon: <img src={success} alt='success icon'/>},
  error:   { title: "Error",    closeable: true,    icon: <img src={warning} alt='warning icon'/>},
  loading: { title: "Loading",  closeable: false,   icon: <Hourglass/>},
};

function StatusWindow({type, message, onClose}: StatusProp) {
    const style = statusStyle[type];

    return (
        <dialog open className="absolute top-1/2 left-1/2 z-10 w-1/5 -translate-x-1/2 -translate-y-1/2">
            <Window className="h-3/4 w-full flex items-center">
                <WindowHeader active>
                    <span>{style.title}</span>
                </WindowHeader>
                <div className="flex flex-col items-center justify-center gap-2 h-full">
                <WindowContent className="flex items-center">
                    {style.icon}
                    <p>{message}</p>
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

export default StatusWindow;
