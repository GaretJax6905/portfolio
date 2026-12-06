// Peer review fixes from portfolio issue #3 (Mo, Dec 6, 2026).
import { render, screen, within } from '@testing-library/react';
import App from '../App';
import LayoutA from '../layouts/LayoutA';

describe('issue #3: résumé file and LinkedIn expectations', () => {
  it('the résumé page offers a direct, labeled PDF download (no Print → Save as PDF step)', () => {
    window.location.hash = '#/resume';
    render(<App />);
    const link = screen.getByRole('link', { name: 'Download résumé (PDF)' });
    expect(link.getAttribute('href')).toMatch(/Thomas-Moylan-Resume\.pdf$/);
    expect(link).toHaveAttribute('download', 'Thomas-Moylan-Resume.pdf');
    expect(screen.queryByText(/save as pdf/i)).not.toBeInTheDocument();
    window.location.hash = '';
  });

  it('the PDF the link points to is actually in public/ (so it ships with the build)', () => {
    const files = import.meta.glob('../../public/*.pdf', { query: '?url', import: 'default' });
    expect(Object.keys(files)).toContain('../../public/Thomas-Moylan-Resume.pdf');
  });

  it('the first-screen links include the PDF and warn that LinkedIn may ask to sign in', () => {
    render(<LayoutA />);
    const links = screen.getAllByRole('list', { name: 'Professional links' })[0];
    expect(within(links).getByRole('link', { name: 'Résumé (PDF)' })).toHaveAttribute(
      'download',
      'Thomas-Moylan-Resume.pdf',
    );
    expect(within(links).getByText(/linkedin may ask you to sign in/i)).toBeInTheDocument();
  });
});
