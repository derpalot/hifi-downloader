import { useState } from 'react';
import { Button, TextInput, Select, Window, WindowHeader } from 'react95';
import SearchResult from '../components/search-result.js';
import { useWindows } from '../components/window-manager.js';
import { type SearchKind, searchRegistry } from '../types/search.js';

function DownloaderWindow() {
    const [type, setType] = useState<SearchKind>('ALBUM');
    const [query, setQuery] = useState('');
    const { windows, open } = useWindows();
    
    const handleSearch = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const q = query.trim();
        if (!q) return;
        open(`search-${type}-${q.toLowerCase()}`, <SearchResult type={type} query={q} />);
    };
    
    return (
        <Window className="!flex !flex-col w-16/17 h-[95vh]">

            <WindowHeader active={windows.length === 0}>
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
            </div>
        </Window>
    )
}

export default DownloaderWindow;
