import { useEffect, useState } from 'react';

export function LoadingSequence({ ready }: { ready: boolean }) {
  const [dismissed, setDismissed] = useState(false);
  useEffect(() => {
    if (!ready) return;
    const timeout = window.setTimeout(() => setDismissed(true), 1000);
    return () => window.clearTimeout(timeout);
  }, [ready]);
  // Fallback canvas does not fire onCreated. Do not leave navigation behind an indefinite overlay.
  useEffect(() => {
    const timeout = window.setTimeout(() => setDismissed(true), 6000);
    return () => window.clearTimeout(timeout);
  }, []);
  return <div className={`loading-sequence ${dismissed ? 'dismissed' : ''}`} aria-hidden={dismissed} role="status">
    <div className="loading-stars" />
    <span className="loading-orbit" /><span className="eyebrow">PIYUSH.WORLD</span>
    <p>{ready ? 'Your universe awaits.' : 'Establishing a view of the universe'}</p>
    <span className="loading-line" />
  </div>;
}
