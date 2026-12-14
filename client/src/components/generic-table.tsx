import type { Header } from '../types/search.js';
import { Button, Table, TableBody, TableDataCell, TableHead, TableHeadCell, TableRow } from 'react95';

type GenericTableProps<T extends { id: number }> = {
    header: Header<T>[];
    items: T[];
    loadMore?: () => void;
    onSelect?: (row: T) => void;
};

function GenericTable<T extends { id: number }>(
    { header, items, loadMore, onSelect }: GenericTableProps<T>
) {
    return (
        <div>
            <Table>
                <TableHead className="sticky top-0">
                    <TableRow className="pointer-events-none">
                        {header.map((h) => <TableHeadCell style={{ textAlign: 'center' }}>{h.label}</TableHeadCell>)}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {items.map(item =>
                        <TableRow
                            key={item.id}
                            onDoubleClick={onSelect && (() => onSelect(item))}
                            className={onSelect ? 'cursor-pointer': 'pointer-events:none'}
                        >

                        {header.map(h => (
                            <TableDataCell style={{ textAlign: 'center' }}>{h.render(item)}</TableDataCell>
                        ))}
                        </TableRow>
                    )}
                </TableBody>
            </Table>

            { loadMore && (
                <Button onClick = {loadMore} className="w-screen">
                    <span>Load More</span>
                </Button>
            )}
        </div>
    )
}

export default GenericTable;
