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

interface ResultTableProp {
    results: SearchResults;
}

const headers = ['Picture', 'Artist'];

function ArtistResults({results}: {results: ResultTableProp}) {
    // TODO
    // load more and get the results to be updated or something look into that
    // add the downlaod button onto both albums and track which just calls the api
    // artist opens into another page of just the artist and all their albums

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
                <TableRow key={result.id} className="p-10">
                    <TableDataCell className="flex flex-col items-center justify-center">
                        <img src={'https://resources.tidal.com/images/' + id.replaceAll('-','/') + '/80x80.jpg'}
                            alt="artist image"/>
                    </TableDataCell>
                    <TableDataCell>{ result.name }</TableDataCell>
                </TableRow>     
            ))}
          </TableBody>
        </Table>
    )
}

export default ArtistResults;
