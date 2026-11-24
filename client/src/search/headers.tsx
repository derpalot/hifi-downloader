import download from '../assets/download.svg';
import { coverUrl, formatDuration } from '../services/utils.js';
import type { Header, DownloadType, Artist, Album, Track } from '../types/api.js';

const downloadLink = (type: DownloadType, id: number) => (
    <a href={`/download/${type}/${id}`}>
        <img src={download} alt-text='Download Button'/>
    </a>
)

export const artistHeaders: Header<Artist>[] = [
    { key: 'picture', label: 'Artwork', render: a => <img src={coverUrl(a.picture, 160)} alt='Artist Image'/> },
    { key: 'name', label: 'Artist', render: a => a.name },
];

export const albumHeaders: Header<Album>[] = [
    { key: 'cover', label: 'Artwork', render: a => <img src={coverUrl(a.cover, 80)} alt='Album Image'/> },
    { key: 'title', label: 'Title', render: a => a.title},
    { key: 'artist', label: 'Artist', render: a => a.artists[0].name},
    { key: 'releaseDate', label: 'Year', render: a => a.releaseDate},
    { key: 'id', label: 'Download', render: a => downloadLink('ALBUM', a.id) },
]

export const trackHeaders: Header<Track>[] = [
    { key: 'album', label: 'Artwork', render: a => <img src={coverUrl(a.album.cover, 80)} alt='Album Image'/> },
    { key: 'title', label: 'Title', render: a => a.title},
    { key: 'artist', label: 'Artist', render: a => a.artist.name},
    { key: 'duration', label: 'Duration', render: a => formatDuration(a.duration)},
    { key: 'id', label: 'Download', render: a => downloadLink('TRACK', a.id) },
]
