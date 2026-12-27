import { describe, it, expect } from 'vitest';
import { screen, waitFor, fireEvent, within } from '@testing-library/react';
import { renderRoute } from '../test/renderRoute';
import { SITE_TITLE } from '../lib/usePageTitle';

describe('page titles', () => {
  it.each([
    ['/', SITE_TITLE],
    ['/getting-started', 'Getting started — AKDS'],
    ['/components', 'Components — AKDS'],
    ['/components/button', 'Button — AKDS'],
    ['/components/text-input', 'Text input — AKDS'],
    ['/components/not-a-component', 'Component not found — AKDS'],
    ['/tokens', 'Token architecture — AKDS'],
    ['/tokens/all', 'All tokens — AKDS'],
    ['/icons', 'Icons — AKDS'],
    ['/packages', 'Packages — AKDS'],
    ['/guidelines/design', 'Design guidelines — AKDS'],
    ['/guidelines/accessibility', 'Accessibility guidelines — AKDS'],
    ['/no-such-page', 'Page not found — AKDS'],
  ])('%s → "%s"', async (path, title) => {
    document.title = 'stale';
    renderRoute(path);
    await waitFor(() => expect(document.title).toBe(title));
  });

  it('every route has a distinct title', async () => {
    const paths = ['/', '/getting-started', '/components', '/components/button', '/tokens', '/tokens/all', '/icons', '/packages', '/guidelines/design', '/guidelines/accessibility'];
    const titles = new Set<string>();
    for (const path of paths) {
      document.title = 'stale';
      const { unmount } = renderRoute(path);
      await waitFor(() => expect(document.title).not.toBe('stale'));
      titles.add(document.title);
      unmount();
    }
    expect(titles.size).toBe(paths.length);
  });

  it('updates the title on client-side navigation', async () => {
    renderRoute('/components');
    await waitFor(() => expect(document.title).toBe('Components — AKDS'));
    await screen.findByRole('heading', { level: 1, name: 'Components' });
    fireEvent.click(within(screen.getByRole('main')).getByRole('link', { name: 'Button' }));
    await waitFor(() => expect(document.title).toBe('Button — AKDS'));
  });
});
