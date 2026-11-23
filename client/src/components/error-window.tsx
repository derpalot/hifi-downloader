import { Button, Window, WindowHeader, WindowContent } from 'react95';
import warning from '../assets/warning.svg';

type ErrorProp = {
    message: string;
    onClose: () => void;
}


function ErrorWindow({message, onClose}: ErrorProp) {
    if (message === null) {
        return null;
    }
    return (
        <dialog open className="absolute top-1/2 left-1/2 z-10 w-3/4 -translate-x-1/2 -translate-y-1/2">
            <Window className="h-3/4 w-full flex items-center">
                <WindowHeader active>
                    <span>ERROR</span>
                </WindowHeader>
                <div className="flex flex-col items-center justify-center gap-2 h-full">
                <WindowContent className="flex items-center">
                    <img src={warning} alt='warning icon'/>
                    <p>{message}</p>
                </WindowContent>
                <Button onClick={onClose}>
                    <span>OK</span>
                </Button>
                </div>
            </Window>
        </dialog>
    )
}

export default ErrorWindow;
