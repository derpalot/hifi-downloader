import { useState } from 'react';
import { Button, TextInput, Select, Window, WindowHeader, styleReset } from 'react95';
import { createGlobalStyle, ThemeProvider } from 'styled-components';

import original from 'react95/dist/themes/original';
import ms_sans_serif from 'react95/dist/fonts/ms_sans_serif.woff2';
import ms_sans_serif_bold from 'react95/dist/fonts/ms_sans_serif_bold.woff2';

import ResultWindow from './components/result-window';
import { search } from './services/api.js';
import type { SearchKind, SearchResults } from './types/api.js';

const GlobalStyles = createGlobalStyle`
    ${styleReset}
    @font-face {
      font-family: 'ms_sans_serif';
      src: url('${ms_sans_serif}') format('woff2');
      font-weight: 400;
      font-style: normal
    }
    @font-face {
      font-family: 'ms_sans_serif';
      src: url('${ms_sans_serif_bold}') format('woff2');
      font-weight: bold;
      font-style: normal
    }
    body, input, select, textarea {
      font-family: 'ms_sans_serif';
      background: #008080;
    }
`;

const options: { value: SearchKind; label: string }[] = [
    { value: 'TRACK', label: 'Track' },
    { value: 'ALBUM', label: 'Album' },
    { value: 'ARTIST', label: 'Artist' },
];

function App() {
    const [type, setType] = useState<SearchKind>('TRACK');
    const [query, setQuery] = useState('');
    const [submittedQuery, setSubmittedQuery] = useState('');
    const [results, setResults] = useState<SearchResults | null>(null);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!query.trim()) return;
    
        try {
            setResults(await search(query, type, 0));
            setSubmittedQuery(query);
        } catch (err) {
            //return the error window
            console.log(err);
        } 
    };
    
    return (
        <div className="flex h-screen justify-center items-center">
            <GlobalStyles/>
            <ThemeProvider theme={original}>
            <Window className="w-16/17 h-[95vh]">
                <WindowHeader active={true}>
                <span>tidal-downloader.exe</span>
                </WindowHeader>
                <form onSubmit={handleSearch} className="flex flex-col items-center justify-center gap-2 h-full">
                    <div className="flex items-center gap-2 max-w-md">
                            <TextInput
                                type="text"
                                value={query}
                                placeholder="Search..."
                                onChange={(e) => setQuery(e.target.value)}
                                className="max-w-3/4 border border-gray-400 center"
                            />
                            <Select
                                value={type} 
                                options={options}
                                onChange={(e) => setType(e.value)}
                            />
                    </div>
                    <Button type='submit'>Search</Button>
                </form>
                <ResultWindow
                    query={submittedQuery}
                    results={results}
                    onClose={() => setResults(null)}/>
            </Window>
            </ThemeProvider>
        </div>
    )
}

export default App
