import { coverUrl, formatDuration } from '../services/utils.js';
import download from '../assets/download.svg';
import type { DownloadType, Artist, Album, Track } from '../types/api.js';
import type { Column } from '../types/table.js';

const downloadLink = (type: DownloadType, id: number) => (
    <a href={`/download/${type}/${id}`}>
        <img src={download} alt-text='Download Button'/>
    </a>
)

export const artistColumns: Column<Artist>[] = [
    { header: 'Picture',    render: a => <img src={coverUrl(a.picture, 160)} alt='Artist Image'/> },
    { header: 'Name',       render: a => a.name },
]

export const albumColumns: Column<Album>[] = [
    { header: 'Picture',    render: a => <img src={coverUrl(a.cover, 80)} alt='Artist Image'/> },
    { header: 'Title',      render: a => a.title },
    { header: 'Artist',     render: a => a.artist.name }, 
    { header: 'Year',       render: a => a.releaseDate },
    { header: 'Download',   render: a => downloadLink('ALBUM', a.id) },
]

export const trackColumns: Column<Track>[] = [
    { header: 'Picture',    render: a => <img src={coverUrl(a.album.cover, 80)} alt='Artist Image'/> },
    { header: 'Title',      render: a => a.title },
    { header: 'Artist',     render: a => a.artist.name }, 
    { header: 'Duration',   render: a => formatDuration(a.duration) },
    { header: 'Download',   render: a => downloadLink('TRACK', a.id) },
]
