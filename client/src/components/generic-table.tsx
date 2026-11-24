import { Button, Table, TableBody, TableDataCell, TableHead, TableHeadCell, TableRow } from 'react95';
import type { SearchResults } from '../types/api.js';

type Props<T extends { id: number } > = SearchResults<T> & {
    onClick: () => void;
    onSelect?: (item: T) => void;
}

function GenericTable<T extends { id: number }>({header, data, onClick, onSelect}: Props<T>) {
    return (
        <Table>
            <TableHead>
                <TableRow>
                {header.map((h) => <TableHeadCell>{h.label}</TableHeadCell>)}
                </TableRow>
            </TableHead>
            <TableBody>
                {data.map(item =>
                    <TableRow
                        key={item.id}
                        onSelect={onSelect ? () => onSelect(item) : undefined}
                    >
                    {header.map(h => (
                        <TableDataCell>{h.render(item)}</TableDataCell>
                    ))}
                    </TableRow>
                )}
                <Button onClick = {onClick}>
                    <span>Load More</span>
                </Button>
            </TableBody>
        </Table>
    )
}

export default GenericTable;
