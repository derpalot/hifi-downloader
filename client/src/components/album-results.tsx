import {   
    Table,
    TableBody,
    TableDataCell,
    TableHead,
    TableHeadCell,
    TableRow
} from 'react95';

import download from '../assets/download.svg'; // with import

import type { SearchResults } from '../types/api.js';

const headers = ['Picture', 'Title', 'Artist', 'Release Date', 'Download'];

function AlbumResults({results}: {results: ResultTableProp}) {
    // TODO
    // load more and get the results to be updated or something look into that
    // artist opens into another page of just the artist and all their albums
    console.log(results);

    return (
        <Table className="w-screen h-[50vh] overflow-auto">
            <TableHead>
                <TableRow>
                {headers.map((h) => (
                    <TableHeadCell>{h}</TableHeadCell>
                ))}
            </TableRow>
        </TableHead>
        <TableBody> 
            {results.map((result) => (
                <TableRow key={ result.id } className="p-10">
                    <TableDataCell className="flex flex-col items-center justify-center">
                        <img src={ 'https://resources.tidal.com/images/' + id.replaceAll('-','/') + '/80x80.jpg' }
                            alt="track image"/>
                    </TableDataCell>
                    <TableDataCell className="align-middle">{ result.title }</TableDataCell>
                    <TableDataCell>{ result.artist }</TableDataCell>
                    <TableDataCell>{ result.releaseDate }</TableDataCell>
                    <TableDataCell className="flex justify-center">
                        <a href={'/download/ALBUM/' + result.id}>
                            <img src={download}/>
                        </a>
                    </TableDataCell>
                </TableRow>     
            ))}
          </TableBody>
        </Table>
    )
}

export default AlbumResults;
