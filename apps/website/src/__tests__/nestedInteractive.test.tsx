import { describe, it, expect } from 'vitest';
import { screen, within } from '@testing-library/react';
import { renderRoute } from '../test/renderRoute';

const INTERACTIVE = [
  'a[href]',
  'button',
  'input',
  'select',
  'textarea',
  '[tabindex]',
  '[role="button"]',
  '[role="link"]',
  '[role="switch"]',
  '[role="tab"]',
  '[role="checkbox"]',
].join(', ');

/** Interactive elements that sit inside a link or button, described for the failure message. */
function nestedInteractive(root: ParentNode) {
  return Array.from(root.querySelectorAll<HTMLElement>(INTERACTIVE))
    .filter((el) => el.parentElement?.closest('a[href], button'))
    .map((el) => {
      const host = el.parentElement!.closest('a[href], button')!;
      return `<${el.tagName.toLowerCase()}> "${el.textContent?.trim()}" inside <${host.tagName.toLowerCase()}> "${host.textContent?.trim()}"`;
    });
}

// Hero/landing/token-teaser CTAs still render <a><button>: the fix needs
// Button to support rendering as a link, which is waiting on API approval.
// Remove an entry here when its CTA is converted.
const PENDING_BUTTON_LINKS = ['Get started', 'Browse components', 'Explore token architecture', 'View on GitHub', 'Back home'];

function unexpected(offenders: string[]) {
  return offenders.filter((o) => !PENDING_BUTTON_LINKS.some((label) => o.endsWith(`"${label}"`)));
}

describe('no interactive elements nested in links or buttons', () => {
  it.each([
    ['/', 'home'],
    ['/components', 'components index'],
    ['/components/button', 'Button doc page'],
  ])('%s (%s)', async (path) => {
    const { container } = renderRoute(path);
    await screen.findAllByRole('heading', { level: 1 });
    expect(unexpected(nestedInteractive(container))).toEqual([]);
  });

  it('makes the component name the card link and the preview inert', async () => {
    renderRoute('/components');
    await screen.findByRole('heading', { level: 1, name: 'Components' });
    const link = within(screen.getByRole('main')).getByRole('link', { name: 'Button' });
    expect(link).toHaveAttribute('href', '/components/button');
    expect(link.closest('h3')).not.toBeNull();

    const card = link.closest('.component-card')!;
    const preview = card.querySelector('.component-card__preview')!;
    expect(preview).toHaveAttribute('inert');
    expect(preview.closest('a')).toBeNull();
  });

  it('hides the marquee duplicates from keyboard and assistive tech', async () => {
    const { container } = renderRoute('/');
    await screen.findAllByRole('heading', { level: 1 });
    const cards = Array.from(container.querySelectorAll('.showcase-marquee__card'));
    const half = cards.length / 2;
    expect(cards.length).toBeGreaterThan(0);

    cards.slice(0, half).forEach((card) => {
      expect(card).not.toHaveAttribute('aria-hidden');
      expect(card).not.toHaveAttribute('inert');
    });
    cards.slice(half).forEach((card) => {
      expect(card).toHaveAttribute('aria-hidden', 'true');
      expect(card).toHaveAttribute('inert');
    });

    // Each marquee item is exposed exactly once.
    const marquee = container.querySelector<HTMLElement>('.showcase-marquee')!;
    expect(within(marquee).getAllByRole('switch', { name: 'Switch' })).toHaveLength(1);
  });
});
