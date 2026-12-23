import { useEffect, useState } from 'react';
import { Button, Tab, Tabs, TabBody, Window, WindowHeader } from 'react95';
import { PixelatedImage } from '../services/utils.js';
import { config } from '../config.js';
import TracklistWindow from './tracklist-window.js';
import GenericTable from '../components/generic-table.js';
import { useWindow, useWindows } from '../components/window-manager.js';
import { draggable } from '../services/draggable.js';
import { artistTracksHeader, artistAlbumsHeader } from '../components/headers.js';
import { type Status, statusStyle } from '../components/status.js';
import type { Album, Artist, Discography, Track } from '../types/api.js';
    
type tracklistProps = {
    artist: Artist;
}

function DiscographyWindow({ artist }: tracklistProps) {
    const [status, setStatus] = useState<Status>('loading');
    const [message, setMessage] = useState('loading...');
    const [tab, setTab] = useState( { activeTab: 0 });
    const [tracklist, setTracklist] = useState<Track[]>([]);
    const [albumList, setAlbumList] = useState<Album[]>([]);
    const { open } = useWindows();
    const { close, zIndex, focus, active} = useWindow();

    useEffect(() => {
        async function load() {
            try {
                const data: Discography = await (await fetch(`/artist/${artist.id}`)).json();
                const tracks = data.tracks.map((item) => item);
                setTracklist(tracks.filter((track) => track.audioQuality === config.preferredQuality));
                const albums = data.albums.items.map((item) => item);
                setAlbumList(albums.filter((album) => album.audioQuality === config.preferredQuality));
                setStatus('success');
            } catch (err) {
                setStatus('error');
                setMessage(`Cannot load discogrpahy for ${artist.name}.`);
            }
        }
        load();
    }, []);

    function handleSelect(album: Album) {
        open(`tracklist-${album.id}`, <TracklistWindow album={album} />);
    }

    const handleChange = (value: number,) => {
        setTab({ activeTab: value });
    };

    return (
        <div style={{ zIndex }} onPointerDownCapture={focus} className="absolute max-h-[100svh] top-1/2 left-1/2 w-3/4 -translate-x-1/2 -translate-y-1/2">
            <Window className="w-full">

                <WindowHeader {...draggable} active={active} className="flex items-center justify-between">
                    <span>{artist.name}'s Discography</span>
                    <Button onClick={close}>
                        <span>X</span>
                    </Button>
                </WindowHeader>

                <div className="flex !p-3">
                    <PixelatedImage id={artist.picture} input={160} output={240}/>
                    <span className="flex flex-col justify-center !font-bold !pl-3 !text-4xl">{artist.name}</span>
                </div>

                <Tabs value={tab.activeTab} onChange={handleChange}>
                    <Tab value={0}>Albums</Tab>
                    <Tab value={1}>Tracks</Tab>
                </Tabs>

                {status !== 'success' ? (
                    <div className="flex h-[10svh] w-full items-center justify-center text-center">
                        <span>{statusStyle[status].icon} {message}</span>
                    </div>
                ) :
                (
                    <div>
                        <TabBody>
                            <div className="max-h-[45svh] overflow-y-auto">
                            {tab.activeTab === 0 && (
                                <GenericTable
                                    header={artistAlbumsHeader}
                                    items={albumList}
                                    onSelect={(row) => handleSelect(row as Album)}
                                />
                            )}

                            {tab.activeTab === 1 && (
                                <GenericTable
                                    header={artistTracksHeader}
                                    items={tracklist}
                                />
                            )}

                            </div>
                        </TabBody>
                    </div>
                )}
            </Window>
        </div>
    )
}

export default DiscographyWindow;
