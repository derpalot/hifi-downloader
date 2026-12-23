import { useEffect, useState } from 'react';
import { Button, Table, Window, WindowHeader } from 'react95';
import { PixelatedImage } from '../services/utils.js';
import DownloadButton from '../components/download-button.js';
import Explicit from '../components/explicit-badge.js';
import GenericTable from '../components/generic-table.js';
import { draggable } from '../services/draggable.js';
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
        <div className="absolute top-1/2 left-1/2 z-10 w-3/4 -translate-x-1/2 -translate-y-1/2">
            <Window className="w-full ">
                <WindowHeader {...draggable} active className="flex items-center justify-between"> 
                    <span>Tracklist for "{album.title}"</span>
                    <Button onClick={onClose}>
                        <span>X</span>
                    </Button>
                </WindowHeader>
                <div className="flex !p-2">
                    <PixelatedImage id={album.cover} input={160} output={240}/>
                    <div className="flex flex-col justify-center !p-2">
                        <div className="">
                            <span className="!font-bold !text-[30px]">{album.title}</span>
                            <span className="!pl-2">{album.explicit && <Explicit className="!font-bold !size-7 !text-[30px]"/>}</span>
                        </div>
                        <span className="!text-xl">{album.artists[0].name}</span>
                        <span><DownloadButton type='ALBUM' id={album.id} title={album.title}/></span>
                    </div>
                </div>

                {status !== 'success' ? (
                    <Table>
                        {statusStyle[status].icon} {message}
                    </Table>
                ) :
                (
                    <div className="max-h-[50svh] overflow-y-auto">
                        <GenericTable
                            header={albumTracksHeader}
                            items={tracklist}
                        />
                    </div>
                )}
            </Window>
        </div>
    )
}

export default TracklistWindow;
