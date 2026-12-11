import { useEffect, useState } from 'react';

// Checks whether the resume PDF has actually been added to /public/resume.
export default function useResume(url) {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(url, { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') || '';
        if (!cancelled) setAvailable(res.ok && type.includes('pdf'));
      })
      .catch(() => !cancelled && setAvailable(false));
    return () => {
      cancelled = true;
    };
  }, [url]);

  return available;
}
