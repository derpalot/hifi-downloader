import icon from '../assets/download.svg';
import download from '../services/download.js';
import { useWindows } from '../components/window-manager.js';
import { StatusWindow } from '../windows/status-window.js';
import type { DownloadType } from '../types/download.js';

function DownloadButton({ type, id, title}: { type: DownloadType; id: number; title: string}) {
    const { open } = useWindows();
    
    const handleDownload = async () => {
        const windowId = `status-${type}-${id}`;
        open(windowId, <StatusWindow type='loading' message={`Checking ${title}...`} />);

        try {
            const res = await fetch(`/download/${type}/${id}`, { method: 'HEAD' });
            if (!res.ok) throw new Error();
            open(windowId,
                 <StatusWindow type='success' message={`${title} is added to downloads. It may take a minute to appear.`} />);
            download(type, id);
        } catch {
            open(windowId,
                 <StatusWindow type='error' message={`${title} is not available.`} />);
        }
    };

    return (
        <div>
            <button onClick={handleDownload} className="cursor-pointer">
                <img src={icon} alt="Download Button" className="hover:[filter:saturate(300%)]"/>
            </button>
        </div>
    );
}

export default DownloadButton;
