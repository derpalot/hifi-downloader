import type { ReactNode } from 'react';
import { 
    ScrollView,
    Table,
    TableBody,
    TableDataCell,
    TableHead,
    TableHeadCell,
    TableRow
} from 'react95';

export interface Column<T> {
    header: string;
    render: (item: T) => ReactNode;
}

interface Props<T extends {id: number}> {
    results: T[];
    columns: Column<T>[];
    onSelect?: (item: T) => void;
}

function ResultTable<T extends {id: number}>({results, columns, onSelect}: Props<T>) {
    const nextKind: Record<SearchKind, SearchKind | null> = {
        ARTIST: 'ALBUM',
        ALBUM: 'TRACK',
        TRACK: null,   // nothing to open
    };
    
    const handleSelect = async (from: WindowEntry, item: { id: number; title?: string; name?: string }) => {
        const next = nextKind[from.kind];
        if (!next) {
            // a track was clicked: start a download, show details, etc.
            return;
        }
        // ...fetch children and open the new window with kind: next
    };

    return (
        <ScrollView>
            <Table>
                <TableHead>
                    <TableRow>
                    {columns.map((h) => <TableHeadCell>{h.header}</TableHeadCell>)}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {results.map(item =>
                        <TableRow
                            key={item.id}
                            onSelect={onSelect ? () => onSelect(item) : undefined}
                        >
                        {columns.map(h => (
                            <TableDataCell>{h.render(item)}</TableDataCell>
                        ))}
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </ScrollView>
    )
}

export default ResultTable;
