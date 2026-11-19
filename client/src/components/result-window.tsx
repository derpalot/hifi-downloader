import { Button, Window, WindowHeader } from 'react95';
import ResultTable from './result-table';
import type { SearchType } from '../types/api.js';

type ResultWindowProps = {
    query: string;
    type: SearchType;
    results: string[];
    onClose: () => void;
};

function ResultWindow({query, type, results, onClose}: ResultWindowProps) {
    if (results === null) {
        return null;
    }

    return (
        <dialog open className="absolute top-1/2 left-1/2 z-10 w-3/4 -translate-x-1/2 -translate-y-1/2">
            <Window className="h-full w-full">
                <WindowHeader active className="flex items-center justify-between"> 
                    <span>Search results for {query}</span>
                    <Button onClick={onClose}>
                        <span>X</span>
                    </Button>
                </WindowHeader> 
                <ResultTable result={results} type={type}/>
            </Window>
        </dialog>
    )
}

export default ResultWindow; 
