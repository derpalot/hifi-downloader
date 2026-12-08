import DownloadButton from '../components/download-button.js';
import { formatDuration, PixelatedImage, getTrackArtists } from '../services/utils.js';
import Explict from './explicit-badge.js';
import type { Header } from '../types/search.js';
import type { Artist, Album, Track } from '../types/api.js';

const title: Header<{ title: string, explicit: boolean}> = {
    label: 'Title', 
    render: a =>    
        <div className="flex justify-between">
            <span>{a.title}</span>
            {a.explicit && <span><Explict/></span>}
        </div>
}

export const artistHeaders: Header<Artist>[] = [
    { label: 'Artwork',     render: a => <PixelatedImage id={a.picture} input={160}/>},
    { label: 'Artist',      render: a => a.name},
];

export const albumHeaders: Header<Album>[] = [
    { label: 'Artwork',     render: a => <PixelatedImage id={a.cover} input={80}/>},
    title,
    { label: 'Artist',      render: a => a.artists[0].name},
    { label: 'Year',        render: a => a.releaseDate},
    { label: 'Download',    render: a => <DownloadButton type='ALBUM' id={a.id} title={a.title}/>},
]

export const artistAlbumsHeader: Header<Album>[] = [
    { label: 'Artwork',     render: a => <PixelatedImage id={a.cover} input={80}/>},
    title,
    { label: 'Year',        render: a => a.releaseDate},
    { label: 'Download',    render: a => <DownloadButton type="ALBUM" id={a.id} title={a.title} /> },
]

export const trackHeaders: Header<Track>[] = [
    { label: 'Artwork',     render: a => <PixelatedImage id={a.album.cover} input={80}/>},
    title,
    { label: 'Artists',     render: a => a.artist.name},
    { label: 'Duration',    render: a => formatDuration(a.duration)},
    { label: 'Download',    render: a => <DownloadButton type='TRACK' id={a.id} title={a.title}/>},
]

export const artistTracksHeader: Header<Track>[] = [
    title,
    { label: 'Artists',     render: a => getTrackArtists(a.artists) },
    { label: 'Duration',    render: a => formatDuration(a.duration) },
    { label: 'Download',    render: a => <DownloadButton type="TRACK" id={a.id} title={a.title} /> },
]

export const albumTracksHeader: Header<Track>[] = [
    { label: '#',           render: (t) => t.trackNumber },
    ...artistTracksHeader, 
]
