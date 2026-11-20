import { Button, Window, WindowHeader } from 'react95';
import ResultTable from './result-table';
import type { SearchResults } from '../types/api.js';

type ResultWindowProps = {
    query: string;
    results: SearchResults | null;
    onClose: () => void;
};

function ResultWindow({query, results, onClose}: ResultWindowProps) {
    if (results === null) {
        return null;
    }

    return (
        <dialog open className="absolute top-1/2 left-1/2 z-10 w-3/4 -translate-x-1/2 -translate-y-1/2">
            <Window className="h-3/4 w-full">
                <WindowHeader active className="flex items-center justify-between"> 
                    <span>Search results for "{query}"</span>
                    <Button onClick={onClose}>
                        <span>X</span>
                    </Button>
                </WindowHeader> 
                <ResultTable results={results}/>
            </Window>
        </dialog>
    )
}

export default ResultWindow; 
