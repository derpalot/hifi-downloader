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
        const res = await fetch(`/download/${type}/${id}`, { method: 'HEAD' });       
        if (res.status !== 200) {
            setStatus('error');
            setMessage(`${title} is not available.`);
        } else {
            setStatus('success');
            setMessage(`${title} is added to downloads. It may take a minute to appear.`);
            download(type, id);
        }
    };
    //<img src={icon} alt="Download Button" className="hover:[filter:invert(35%)_sepia(90%)_saturate(2000%)_hue-rotate(200deg)]"/>

    return (
        <div>
            <button onClick={handleDownload} className="cursor-pointer">
                <img src={icon} alt="Download Button" className="hover:[filter:saturate(300%)]"/>
            </button>

            { createPortal(
                <dialog open className="absolute top-1/2 left-1/2 z-10 w-3/4 -translate-x-1/2 -translate-y-1/2">
                    {status !== null && 
                        <StatusWindow
                            type={status}
                            message={message}
                            onClose={() => setStatus(null)}
                        >
                        </StatusWindow>
                    }
                </dialog>,
            document.body)}
        </div>
    );
}

export default DownloadButton;
