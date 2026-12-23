import { useState } from 'react';
import { Button, TextInput, Select, Window, WindowHeader } from 'react95';
import SearchResult from '../components/search-result.js';
import { draggable } from '../services/draggable.js';
import { type SearchKind, searchRegistry } from '../types/search.js';

function DownloaderWindow() {
    const [type, setType] = useState<SearchKind>('ALBUM');
    const [query, setQuery] = useState('');
    const [submitted, setSubmitted] = useState<{ query: string; type: SearchKind } | null>(null);
    
    const handleSearch = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!query.trim()) return;
        setSubmitted({query, type});
    };
    
    return (
        <Window className="!flex !flex-col w-16/17 h-[95vh]">

            <WindowHeader {...draggable} active>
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

            { submitted && 
                <SearchResult
                    type={submitted.type}
                    query={submitted.query}
                    onClose={() => {setSubmitted(null);}}
                />
            }
        </Window>
    )
}

export default DownloaderWindow;
