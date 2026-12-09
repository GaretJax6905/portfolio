// Final Product submissions link straight to one case study, so each needs its own page
// that explains what I built, links the real peer review and its fix, and links to try it and see the code.
import { render, screen, within } from '@testing-library/react';
import App from '../App';
import { caseIdFromHash } from '../CasePage';
import LayoutA from '../layouts/LayoutA';

const finals = [
  { id: 'rps-chaos', title: 'RPS Chaos', issue: 'https://github.com/GaretJax6905/rps-chaos/issues/11', tryIt: /play the demo/i },
  { id: 'group-studio', title: 'IS218 Group Customer Studio', issue: 'https://github.com/GaretJax6905/bench-and-bolt-studio/issues/3', tryIt: /try it/i },
  { id: 'portfolio', title: 'This portfolio', issue: 'https://github.com/GaretJax6905/portfolio/issues/3', tryIt: /visit the site/i },
];

afterEach(() => {
  window.location.hash = '';
});

describe.each(finals)('#/case/$id', ({ id, title, issue, tryIt }) => {
  it('shows only that case study, titled as the page heading', () => {
    window.location.hash = `#/case/${id}`;
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: title })).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(1);
  });

  it('links the peer review issue, the fix and the retry, plus a way to try it and the code', () => {
    window.location.hash = `#/case/${id}`;
    render(<App />);
    const review = screen.getByRole('region', { name: `${title}: peer review` });
    expect(within(review).getByRole('link', { name: /issue #/i })).toHaveAttribute('href', issue);
    expect(within(review).getByRole('link', { name: /commit/i })).toBeInTheDocument();
    expect(review).toHaveTextContent(/their retry/i);
    const article = screen.getByRole('article');
    expect(within(article).getByRole('link', { name: tryIt })).toBeInTheDocument();
    expect(within(article).getByRole('link', { name: /^repository/i })).toBeInTheDocument();
    const reviewCheck = within(article).getAllByRole('listitem').find((li) => /classmate/i.test(li.textContent ?? '') && li.classList.contains('check'));
    expect(reviewCheck).toHaveTextContent(/passed/);
  });

  it('is linked from its card on the main page', () => {
    render(<LayoutA />);
    const card = screen.getByRole('article', { name: title });
    expect(within(card).getByRole('link', { name: /on its own page/i })).toHaveAttribute('href', `#/case/${id}`);
  });
});

it('an unknown case study says so and links back', () => {
  window.location.hash = '#/case/nope';
  render(<App />);
  expect(screen.getByRole('alert')).toHaveTextContent(/doesn’t exist/);
  expect(caseIdFromHash('#/case/rps-chaos')).toBe('rps-chaos');
});
