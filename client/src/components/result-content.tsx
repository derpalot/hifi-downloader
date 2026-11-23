import ResultTable from './result-table.js';
import { artistColumns, albumColumns, trackColumns } from './columns.js';
import type { Album, Artist, Track } from '../types/api.js';

type ContentProps =
    | { kind: 'ARTIST'; results: Artist[] }
    | { kind: 'ALBUM';  results: Album[] }
    | { kind: 'TRACK';  results: Track[] };

function ResultContent(props: ContentProps) {
    if (props.results.length === 0) return <p>No results.</p>;

    switch (props.kind) {
        case 'ARTIST': return <ResultTable results={props.results} columns={artistColumns} />;
        case 'ALBUM':  return <ResultTable results={props.results} columns={albumColumns} />;
        case 'TRACK':  return <ResultTable results={props.results} columns={trackColumns} />;
    }
}

export default ResultContent;
