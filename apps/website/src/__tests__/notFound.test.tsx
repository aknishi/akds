import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderRoute } from '../test/renderRoute';

describe('not-found route', () => {
  it.each(['/does-not-exist', '/guidelines/nope', '/tokens/all/extra'])('renders the in-app not-found page for %s', async (path) => {
    renderRoute(path);
    expect(await screen.findByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back home' })).toHaveAttribute('href', '/');
  });

  it('renders the component-level not-found state for an unknown component slug', async () => {
    renderRoute('/components/not-a-component');
    expect(await screen.findByRole('heading', { level: 1, name: 'Component not found' })).toBeInTheDocument();
  });

  it.each([
    ['/components', 'Components'],
    ['/components/button', 'Button'],
    ['/tokens', 'Token architecture'],
    ['/guidelines/design', 'Design guidelines'],
  ])('does not show not-found for %s', async (path, heading) => {
    renderRoute(path);
    expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
    expect(screen.queryByText('Page not found')).not.toBeInTheDocument();
  });
});
