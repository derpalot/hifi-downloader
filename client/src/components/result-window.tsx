import { Button, Window, WindowHeader } from 'react95';
import ResultContent from './result-content.js';
import type { SearchKind, SearchResults } from '../types/api.js';

type ResultWindowProps = {
    query: string;
    results: SearchResults | null;
    onClose: () => void;
    kind: SearchKind;
};

function ResultWindow({query, results, kind, onClose}: ResultWindowProps) {
    //handle the search function and 
    // add onclick it opens another one and what not 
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
                <ResultContent
                    kind={kind}
                    results={results}
                />
            </Window>
        </dialog>
    )
}

export default ResultWindow; 
