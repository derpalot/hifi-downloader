import { useState } from 'react';
import { Button, Window, WindowHeader } from 'react95';
import GenericTable from '../components/generic-table.js';
import TracklistWindow from '../windows/tracklist-window.js';
import DiscographyWindow from '../windows/discography-window.js';
import { draggable } from '../services/draggable.js';
import type { Album, Artist } from '../types/api.js';
import type { SearchResults, SearchDataMap, SearchKind } from '../types/search.js';

type ResultWindowProps = {
    type: SearchKind;
    results: SearchResults<SearchDataMap[SearchKind]>;
    query: string;
    onClose: () => void;
    loadMore?: () => void;
}

function ResultWindow({type, results, query, onClose, loadMore }: ResultWindowProps) {
    const [openAlbum, setOpenAlbum] = useState<Album | null>(null);
    const [openArtist, setOpenArtist] = useState<Artist | null>(null);

    function handleSelect(row: SearchDataMap[SearchKind]) {
        if (type === 'ALBUM') setOpenAlbum(row as Album);
        if (type === 'ARTIST') setOpenArtist(row as Artist);
    }

    return (
        <div className="absolute max-h-[90svh] top-1/2 left-1/2 z-10 w-3/4 -translate-x-1/2 -translate-y-1/2">
                <Window className="w-full ">
                    <WindowHeader {...draggable} active className="flex items-center justify-between"> 
                        <span>Search results for "{query}"</span>
                        <Button onClick={onClose}>
                            <span>X</span>
                        </Button>
                    </WindowHeader> 
                    <div className="max-h-[80svh] overflow-y-auto">
                        <GenericTable
                            header={results.header}
                            items={results.items}
                            loadMore={loadMore}
                            onSelect={type === 'TRACK' ? undefined : handleSelect}
                        />
                    </div>
                </Window>
                
            {openAlbum && (
                <TracklistWindow album={openAlbum} onClose={() => setOpenAlbum(null)} />
            )}
            
            {openArtist && (
                <DiscographyWindow artist={openArtist} onClose={() => setOpenArtist(null)} />
            )}

        </div>
    )
}

export default ResultWindow; 
