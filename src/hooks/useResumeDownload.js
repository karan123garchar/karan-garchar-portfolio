import { useCallback, useState } from 'react';
import { profile } from '../data/profile';

export function useResumeDownload() {
  const [status, setStatus] = useState('idle');

  const triggerDownload = useCallback(async () => {
    setStatus('checking');
    try {
      const response = await fetch(profile.resumePath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') ?? '';

      // Vite dev/preview returns index.html (text/html) for missing static files
      if (!response.ok || contentType.includes('text/html')) {
        setStatus('missing');
        return;
      }

      const link = document.createElement('a');
      link.href = profile.resumePath;
      link.download = 'Karan_Garchar_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setStatus('downloaded');
    } catch {
      setStatus('missing');
    }
  }, []);

  const resetStatus = useCallback(() => setStatus('idle'), []);

  return { status, triggerDownload, resetStatus };
}
