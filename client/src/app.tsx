import { Button, TextInput, Select, Window, WindowHeader, styleReset } from 'react95';
import { createGlobalStyle, ThemeProvider } from 'styled-components';
import icon from './assets/download.svg';
import original from 'react95/dist/themes/original';
import ms_sans_serif from 'react95/dist/fonts/ms_sans_serif.woff2';
import ms_sans_serif_bold from 'react95/dist/fonts/ms_sans_serif_bold.woff2';

import { useState } from 'react';
import DownloadWindow from './components/download/download-window.js';
import SearchResult from './components/search-result.js';
import { type SearchKind, searchRegistry } from './search/registry.js';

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

function App() {
    // need a state containing all the windows children() and keeps track of which one is active
    const [type, setType] = useState<SearchKind>('ALBUM');
    const [query, setQuery] = useState('');
    const [search, setSearch] = useState(false);
    const [download, setDownload] = useState(false);
    const [submittedQuery, setSubmittedQuery] = useState('');
    
    const handleSearch = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!query.trim()) return;
        setSubmittedQuery(query);
        setSearch(true);
    };

    const displayDownloads = () => {
        setDownload(true);
    };
    
    //const displayDownloads = 
    
    return (
        <div className="flex h-screen justify-center items-center">
            <GlobalStyles/>
            <ThemeProvider theme={original}>
            <Window className="!flex !flex-col w-16/17 h-[95vh]">

                <WindowHeader active>
                <span>tidal-downloader.exe</span>
                </WindowHeader>

                <div className="grid flex-1">
                    <form
                        onSubmit={handleSearch} 
                        className="col-start-1 row-start-1 flex flex-col items-center justify-center gap-2">
                    
                        <div className="flex items-center gap-2 max-w-md">
                            <TextInput
                                type="text"
                                value={query}
                                placeholder="Search..."
                                onChange={(e) => setQuery(e.target.value)}
                                className="max-w-3/4 border border-gray-400 center"
                            />

                            <Select<SearchKind>
                                value={type}
                                options={(Object.keys(searchRegistry) as SearchKind[]).map((key) => ({
                                    value: key,
                                    label: key,
                                }))}
                                onChange={(option) => setType(option.value)}
                                />
                        </div>
                        <Button type='submit'>Search</Button>
                    </form>

                    <div className="col-start-1 row-start-1 flex items-start justify-end p-2!">
                        <Button onClick={displayDownloads}><img src={icon} /></Button>
                    </div>

                </div>

                { download&& 
                    <DownloadWindow
                        onClose={() => {setDownload(false);}}
                    />
                }

                { search && 
                    <SearchResult
                        type={type}
                        query={submittedQuery}
                        onClose={() => {setSearch(false);}}
                    />
                }
            </Window>
            </ThemeProvider>
        </div>
    )
}

export default App
