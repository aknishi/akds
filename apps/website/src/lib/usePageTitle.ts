import React from 'react';

export const SITE_TITLE = 'AKDS — A React Design System';

/** "Button" → "Button — AKDS". Without a page name, the site's own title. */
export function formatPageTitle(page?: string): string {
  return page ? `${page} — AKDS` : SITE_TITLE;
}

/**
 * Sets document.title for the current page. The page name goes first so tabs
 * and screen-reader announcements are distinguishable. The title isn't reset on
 * unmount: during a route change the outgoing page unmounts after the incoming
 * one may have set its title, and a reset would clobber it.
 */
export function usePageTitle(page?: string) {
  React.useEffect(() => {
    document.title = formatPageTitle(page);
  }, [page]);
}
