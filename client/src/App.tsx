import { useState } from 'react';
import { Button, TextInput, Select, Window, WindowHeader, styleReset } from 'react95';
import { createGlobalStyle, ThemeProvider } from 'styled-components';

import original from 'react95/dist/themes/original';
import ms_sans_serif from 'react95/dist/fonts/ms_sans_serif.woff2';
import ms_sans_serif_bold from 'react95/dist/fonts/ms_sans_serif_bold.woff2';

import ErrorWindow from './components/error-window';
import ResultWindow from './components/result-window';
import { search } from './services/search.js';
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
    { value: 'TRACK', label: 'Track' }, { value: 'ALBUM', label: 'Album' },
    { value: 'ARTIST', label: 'Artist' },
];

function App() {
    // need a state containing all the windows children() and keeps track of which one is active
    const [type, setType] = useState<SearchKind>('TRACK');
    const [query, setQuery] = useState('');
    const [active, setActive] = useState(true);
    const [submittedQuery, setSubmittedQuery] = useState('');
    const [results, setResults] = useState<SearchResults | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!query.trim()) return;
    
        try {
            setResults(null);
            setResults(await search(query, type, 0));
            setSubmittedQuery(query);
            setActive(false);
        } catch (err) {
            //return the error window
            setError(err.message);
        } 
    };
    
    return (
        <div className="flex h-screen justify-center items-center">
            <GlobalStyles/>
            <ThemeProvider theme={original}>
            <Window className="w-16/17 h-[95vh]">
                <WindowHeader active={active}>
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
                <ErrorWindow 
                    message={error}
                    onClose={() => {setError(null);}}/>
                <ResultWindow
                    query={submittedQuery}
                    results={results}
                    kind={type}
                    onClose={() => {setResults(null); setActive(true);}}/>
            </Window>
            </ThemeProvider>
        </div>
    )
}

export default App
