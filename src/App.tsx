import { useEffect, useState } from 'react';
import LayoutA from './layouts/LayoutA';
import LayoutB from './layouts/LayoutB';
import Resume from './Resume';
import CasePage, { caseIdFromHash } from './CasePage';

export type Route = 'a' | 'b' | 'resume' | 'case';

export function routeFromHash(hash: string): Route {
  if (hash.startsWith('#/b')) return 'b';
  if (hash.startsWith('#/resume')) return 'resume';
  if (hash.startsWith('#/case/')) return 'case';
  return 'a';
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => routeFromHash(window.location.hash));
  const [caseId, setCaseId] = useState(() => caseIdFromHash(window.location.hash));

  useEffect(() => {
    const onHash = () => {
      setRoute(routeFromHash(window.location.hash));
      setCaseId(caseIdFromHash(window.location.hash));
      window.scrollTo(0, 0);
      document.getElementById('main')?.focus({ preventScroll: true });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  return (
    <div className={`site theme-${route === 'case' ? 'a' : route}`}>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>
        Skip to content
      </a>
      <nav className="topbar" aria-label="Site">
        <a href="#/" aria-current={route === 'a' || route === 'case' ? 'page' : undefined}>
          Work
        </a>
        <a href="#/resume" aria-current={route === 'resume' ? 'page' : undefined}>
          Résumé
        </a>
      </nav>
      <main id="main" tabIndex={-1}>
        {route === 'a' && <LayoutA />}
        {route === 'b' && (
          <>
            <p className="not-chosen" role="note">
              Layout B (not chosen), kept for comparison. <a href="#/">Back to the main site</a>
            </p>
            <LayoutB />
          </>
        )}
        {route === 'resume' && <Resume />}
        {route === 'case' && <CasePage id={caseId} />}
      </main>
    </div>
  );
}
