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
                        {header.map((h) => <TableHeadCell className="text-center">{h.label}</TableHeadCell>)}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {items.map(item =>
                        <TableRow
                            key={item.id}
                            onDoubleClick={onSelect && (() => onSelect(item))}
                            className={onSelect ? 'cursor-pointer' : 'pointer-events:none'}
                        >

                        {header.map(h => (
                            <TableDataCell className="!align-middle !py-3">
                                <div className="flex flex-col items-center text-center">
                                    {h.render(item)}
                                </div>
                            </TableDataCell>
                        ))}
                        </TableRow>
                    )}
                </TableBody>
            </Table>

            { loadMore && (
                <div className="flex justify-center">
                    <Button onClick={loadMore}>Load More</Button>
                </div>
            )}
        </div>
    )
}

export default GenericTable;
