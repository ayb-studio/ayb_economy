import { useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import type { AdLocation } from '../types';

interface Props {
  location: AdLocation;
  articleId?: string;
}

export default function AdDisplay({ location, articleId }: Props) {
  const { state } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);

  const ads = state.ads.filter(a =>
    a.location === location &&
    a.active &&
    // if ad has articleId, only show on that article; global ads (no articleId) show everywhere
    (!a.articleId || a.articleId === articleId)
  );

  if (ads.length === 0) return null;

  useEffect(() => {
    if (!containerRef.current) return;
    const scripts = containerRef.current.querySelectorAll('script');
    scripts.forEach(oldScript => {
      const newScript = document.createElement('script');
      Array.from(oldScript.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value));
      newScript.textContent = oldScript.textContent;
      oldScript.parentNode?.replaceChild(newScript, oldScript);
    });
  }, [ads]);

  return (
    <div ref={containerRef} className="ad-slot my-4 flex flex-col gap-4">
      {ads.map(ad => (
        <div key={ad.id} className="ad-container overflow-hidden rounded-xl" dangerouslySetInnerHTML={{ __html: ad.code }} />
      ))}
      <style>{`
        .ad-slot { max-width: 100%; }
        .ad-container > * { max-width: 100% !important; }
        .ad-container iframe { max-width: 100% !important; }
        .ad-container ins { display: block; max-width: 100%; }
      `}</style>
    </div>
  );
}
