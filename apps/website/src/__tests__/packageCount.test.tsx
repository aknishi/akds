import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderRoute } from '../test/renderRoute';
import { packages, packageCountWord } from '../content/packages';
import { componentRegistry } from '../content/components/registry';

describe('package count copy', () => {
  it('derives the count word from the package data', () => {
    expect(packages).toHaveLength(5);
    expect(packageCountWord).toBe('five');
  });

  it('home page heading matches the number of package cards', async () => {
    renderRoute('/');
    expect(await screen.findByRole('heading', { level: 2, name: 'Five packages, one monorepo' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: `${componentRegistry.length} components, one design language` })).toBeInTheDocument();
  });

  it('packages page lede states the same count', async () => {
    renderRoute('/packages');
    expect(await screen.findByText(/published as five independent, versioned packages/)).toBeInTheDocument();
  });
});
