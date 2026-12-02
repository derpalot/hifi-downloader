import { useSearchContext} from './search-context.js';
import { Button, Table, TableBody, TableDataCell, TableHead, TableHeadCell, TableRow } from 'react95';

function GenericTable() {
    const { results, loadMore }= useSearchContext();
                    //<TableRow
                    //    key={item.id}
                    //    onSelect={onSelect ? () => onSelect(item) : undefined}
                    //>
    // if item is album display tracks
    // the album should contain all the track information already so just past it to

    // if item is artist display artist albums
    // get the artist id and fetch and get the information and display it
    

    // on select for each row needs to be double click

    return (
        <div>
        <Table>
            <TableHead>
                <TableRow>
                {results.header.map((h) => <TableHeadCell>{h.label}</TableHeadCell>)}
                </TableRow>
            </TableHead>
            <TableBody>
                {results.data.map(item =>
                    <TableRow
                        key={item.id}
                    >
                    {results.header.map(h => (
                        <TableDataCell>{h.render(item)}</TableDataCell>
                    ))}
                    </TableRow>
                )}
            </TableBody>
        </Table>

        { loadMore &&
            <Button onClick = {loadMore} className="w-screen">
                <span>Load More</span>
            </Button>
        }

        { !loadMore &&
            <p>No more search results.</p>
        }
        </div>
    )
}

export default GenericTable;
