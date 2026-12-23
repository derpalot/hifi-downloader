import { useState } from 'react';
import { createPortal } from 'react-dom';
import icon from '../assets/download.svg';
import download from '../services/download.js';
import { StatusWindow } from '../windows/status-window.js';
import type { Status } from '../components/status.js';
import type { DownloadType } from '../types/download.js';

function DownloadButton({ type, id, title}: { type: DownloadType; id: number; title: string}) {
    const [status, setStatus] = useState<Status | null>(null);
    const [message, setMessage] = useState('');
    
    const handleDownload = async () => {
        setStatus('loading');
        setMessage('loading...');
        try {
            const res = await fetch(`/download/${type}/${id}`, { method: 'HEAD' });
            if (!res.ok) throw new Error();
            setStatus('success');
            setMessage(`${title} is added to downloads. It may take a minute to appear.`);
            download(type, id);
        } catch {
            setStatus('error');
            setMessage(`${title} is not available.`);
        }
    };

    return (
        <div>
            <button onClick={handleDownload} className="cursor-pointer">
                <img src={icon} alt="Download Button" className="hover:[filter:saturate(300%)]"/>
            </button>

            {status !== null && createPortal(
                <StatusWindow
                    type={status}
                    message={message}
                    onClose={() => setStatus(null)}
                />,
                document.body
            )}
        </div>
    );
}

export default DownloadButton;
