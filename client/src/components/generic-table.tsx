import type { SearchResults } from '../types/search.js';
import { Button, Table, TableBody, TableDataCell, TableHead, TableHeadCell, TableRow } from 'react95';

type Props<T extends { id: number } > = SearchResults<T> & {
    loadMore: () => void;
    onSelect?: (item: T) => void;
}

function GenericTable<T extends { id: number }>(
    {header, data, loadMore, onSelect}: Props<T>) {
    return (
        <div>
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
            </TableBody>
        </Table>
        <Button onClick = {loadMore} className="w-screen">
            <span>Load More</span>
        </Button>
        </div>
    )
}

export default GenericTable;
