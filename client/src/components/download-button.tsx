import { useState } from 'react';
import { createPortal } from 'react-dom';
import icon from '../assets/download.svg';
import SuccessWindow from './success-window.js';
//import ErrorWindow from './error-window.js';
import download from '../services/download.js';
import type { DownloadType } from '../types/download.js';

function DownloadButton({ type, id, title}: { type: DownloadType; id: number; title: string}) {
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
    
    const handleDownload = async () => {
        download(type, id);
        setStatus('success');
    };

    return (
        <div>
            <button onClick={handleDownload}>
                <img src={icon} alt="Download Button" />
            </button>

            {status === 'success' && 
                createPortal(
                    <dialog open className="absolute top-1/2 left-1/2 z-10 w-3/4 -translate-x-1/2 -translate-y-1/2">
                        <SuccessWindow 
                            message={`${title} added to downloads`}
                            onClose={()=>{ setStatus('idle') }}
                        />
                    </dialog>,
                document.body)
            }
        </div>
    );
}

export default DownloadButton;
