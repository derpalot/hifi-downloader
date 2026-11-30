import { Button, Window, WindowHeader, WindowContent } from 'react95';

type SuccessProp = {
    message: string;
    onClose: () => void;
}

function SuccessWindow({message, onClose}: SuccessProp) {
    return (
        <dialog open className="absolute top-1/2 left-1/2 z-10 w-3/4 -translate-x-1/2 -translate-y-1/2">
            <Window className="h-3/4 w-full flex items-center">
                <WindowHeader active>
                    <span>Success</span>
                </WindowHeader>
                <div className="flex flex-col items-center justify-center gap-2 h-full">
                <WindowContent className="flex items-center">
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

export default SuccessWindow;
