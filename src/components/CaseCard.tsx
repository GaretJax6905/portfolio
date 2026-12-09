import type { CaseStudy } from '../content';
import { CheckLine, LinkOut, StatusBadge } from './Shared';

/** Hash link to a case study's own page, e.g. #/case/rps-chaos. */
export const caseHref = (id: string) => `#/case/${id}`;

/**
 * One case study. In the list (Layout A) the title is an h3 with h4 sections;
 * on its own page the title is the h1 and sections are h2.
 */
export function CaseCard({ c, standalone = false }: { c: CaseStudy; standalone?: boolean }) {
  const Title = standalone ? 'h1' : 'h3';
  const H = standalone ? 'h2' : 'h4';
  const titleId = `${c.id}-${standalone ? 'page' : 'a'}`;
  return (
    <article id={standalone ? undefined : c.id} className="a-card" aria-labelledby={titleId}>
      <p className="kind">
        {c.kind} <StatusBadge status={c.status} />
      </p>
      <Title id={titleId}>{c.title}</Title>
      <p>{c.summary}</p>
      {c.links.length > 0 && (
        <ul className="card-links" aria-label={`${c.title} links`}>
          {c.links.map((l) => (
            <li key={l.href}>
              <LinkOut link={l} />
            </li>
          ))}
        </ul>
      )}
      <H>Problem</H>
      <p>{c.problem}</p>
      <H>Decisions</H>
      <ul>
        {c.decisions.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
      <H>My part</H>
      <p>{c.myPart}</p>
      <H>AI draft → what I checked → result</H>
      <p>
        {c.aiUse.draft} {c.aiUse.checked} <em>{c.aiUse.result}</em>
      </p>
      <H>Checks</H>
      <ul className="checks">
        {c.checks.map((k) => (
          <CheckLine key={k.name} check={k} />
        ))}
      </ul>
      {c.peerReview && (
        <section className="peer-review" aria-label={`${c.title}: peer review`}>
          <H>Peer review → what changed → retry</H>
          <dl>
            <dt>Reviewer’s issue</dt>
            <dd>
              <LinkOut link={c.peerReview.issue} /> · {c.peerReview.reviewer}
            </dd>
            <dt>What they found</dt>
            <dd>{c.peerReview.found}</dd>
            <dt>What I changed</dt>
            <dd>
              {c.peerReview.changed} (<LinkOut link={c.peerReview.fix} />)
            </dd>
            <dt>Their retry</dt>
            <dd>{c.peerReview.retry}</dd>
          </dl>
        </section>
      )}
      <H>Limits</H>
      <ul>
        {c.limits.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
      <H>What I learned</H>
      <p>{c.learned}</p>
      {!standalone && (
        <p className="permalink">
          <a href={caseHref(c.id)}>Open the {c.title} case study on its own page</a>
        </p>
      )}
    </article>
  );
}
