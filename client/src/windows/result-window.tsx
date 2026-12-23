import { Button, Window, WindowHeader } from 'react95';
import GenericTable from '../components/generic-table.js';
import TracklistWindow from '../windows/tracklist-window.js';
import DiscographyWindow from '../windows/discography-window.js';
import { useWindow, useWindows } from '../components/window-manager.js'
import { draggable } from '../services/draggable.js';
import type { Album, Artist } from '../types/api.js';
import type { SearchResults, SearchDataMap, SearchKind } from '../types/search.js';

type ResultWindowProps = {
    type: SearchKind;
    results: SearchResults<SearchDataMap[SearchKind]>;
    query: string;
    loadMore?: () => void;
}

function ResultWindow({type, results, query, loadMore }: ResultWindowProps) {
    const { open } = useWindows();
    const { close, zIndex, active, focus } = useWindow();

    function handleSelect(row: SearchDataMap[SearchKind]) {
        if (type === 'ALBUM') {
            const album = row as Album;
            open(`tracklist-${album.id}`, <TracklistWindow album={album} />);
        }
        if (type === 'ARTIST') {
            const artist = row as Artist;
            open(`discography-${artist.id}`, <DiscographyWindow artist={artist} />);
        }
    }

    return (
        <div style={{ zIndex }} onPointerDownCapture={focus} className="absolute max-h-[80svh] top-1/2 left-1/2 w-3/4 -translate-x-1/2 -translate-y-1/2">
            <Window className="w-full">
                <WindowHeader {...draggable} active={active} className="flex items-center justify-between">
                    <span>Search results for "{query}"</span>
                    <Button onClick={close}>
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
        </div>
    )
}

export default ResultWindow; 
