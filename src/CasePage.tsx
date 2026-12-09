import { useEffect } from 'react';
import { caseStudies, profile } from './content';
import { CaseCard } from './components/CaseCard';
import { ProfileLinks } from './components/Shared';

/** "#/case/rps-chaos" → "rps-chaos"; anything else → "". */
export function caseIdFromHash(hash: string): string {
  const m = hash.match(/^#\/case\/([\w-]+)/);
  return m ? m[1] : '';
}

/** One case study on its own page, so it can be linked directly (e.g. from a course submission). */
export default function CasePage({ id }: { id: string }) {
  const c = caseStudies.find((x) => x.id === id);

  useEffect(() => {
    document.title = c ? `${c.title} · ${profile.name}` : 'Thomas Moylan — portfolio';
    return () => {
      document.title = 'Thomas Moylan — portfolio';
    };
  }, [c]);

  return (
    <div className="case-page">
      <p className="back">
        <a href="#/">← All work by {profile.name}</a>
      </p>
      {c ? (
        <CaseCard c={c} standalone />
      ) : (
        <p role="alert">
          That case study doesn’t exist. <a href="#/">See all case studies</a>
        </p>
      )}
      <ProfileLinks />
    </div>
  );
}
