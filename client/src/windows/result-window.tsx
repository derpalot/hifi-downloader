import GenericTable from '../components/generic-table.js';
import { Button, ScrollView, Window, WindowHeader } from 'react95';

type ResultWindowProps = {
    query: string;
    onClose: () => void;
    loadMore?: () => void;
}

function ResultWindow(
    {query, onClose}: ResultWindowProps) {

    return (
        <dialog open className="absolute top-1/2 left-1/2 z-10 w-3/4 -translate-x-1/2 -translate-y-1/2">
            <Window className="w-full ">
                <ScrollView>
                <WindowHeader active className="flex items-center justify-between"> 
                    <span>Search results for "{query}"</span>
                    <Button onClick={onClose}>
                        <span>X</span>
                    </Button>
                </WindowHeader> 
                <div className="h-[80svh] overflow-y-auto">
                <GenericTable/>
                </div>
                </ScrollView>
            </Window>
        </dialog>
    )
}

export default ResultWindow; 
