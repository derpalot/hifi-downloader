import { useEffect, useState } from 'react';
import { Button, Table, Window, WindowHeader } from 'react95';
import { PixelatedImage } from '../services/utils.js';
import DownloadButton from '../components/download-button.js';
import Explicit from '../components/explicit-badge.js';
import GenericTable from '../components/generic-table.js';
import { albumTracksHeader } from '../components/headers.js';
import { type Status, statusStyle } from '../components/status.js';
import type { Album, Track } from '../types/api.js';

    
type tracklistProps = {
    album: Album;
    onClose: () => void;
}

function TracklistWindow({ album, onClose }: tracklistProps) {
    const [status, setStatus] = useState<Status>('loading');
    const [message, setMessage] = useState('loading...');
    const [tracklist, setTracklist] = useState<Track[]>([]);

    useEffect(() => {
        async function load() {
            try {
                const data: Album = await (await fetch(`/album/${album.id}`)).json();
                setTracklist(data.items.map(({ item }) => item ));
                setStatus('success');
            } catch (err) {
                setStatus('error');
                setMessage(`Cannot load tracks for ${album.title}.`);
            }
        }
        load();
    }, []);

    return (
        <dialog open className="absolute top-1/2 left-1/2 z-10 w-3/4 -translate-x-1/2 -translate-y-1/2">
            <Window className="w-full ">
                <WindowHeader active className="flex items-center justify-between"> 
                    <span>Tracklist for "{album.title}"</span>
                    <Button onClick={onClose}>
                        <span>X</span>
                    </Button>
                </WindowHeader>
                <div className="flex">
                    <PixelatedImage id={album.cover} input={160} output={240}/>
                    {album.title} {album.artists[0].name}
                    {album.explicit && <Explicit/>}
                    <DownloadButton type='ALBUM' id={album.id} title={album.title}/>
                </div>

                {status !== 'success' ? (
                    <Table>
                        {statusStyle[status].icon} {message}
                    </Table>
                ) :
                (
                    <div className="h-[50svh] overflow-y-auto">
                        <GenericTable
                            header={albumTracksHeader}
                            items={tracklist}
                        />
                    </div>
                )}
            </Window>
        </dialog>
    )
}

export default TracklistWindow;
