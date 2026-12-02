import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/links';
import { GAMES } from '@/data/games';

/**
 * Real last-modified date per page: the last commit that changed what the page
 * shows (its page file, src/data/games.ts for data-driven pages, or its ledger
 * "Sources" list). Never use the build time: every deploy would claim every
 * page changed, and search engines learn to ignore lastmod (Grok audit
 * 2026-12-01, item 7). Bump a page's date in the same commit that changes it.
 */
const PAGE_DATES: Record<string, string> = {
  '': '2026-12-01',
  '/comparison': '2026-10-20',
  '/star-citizen': '2026-12-01',
  '/is-star-citizen-worth-it': '2026-12-01',
  '/is-star-citizen-a-scam': '2026-12-01',
  '/star-citizen-player-count': '2026-12-01',
  '/best-space-games': '2026-12-01',
  '/star-citizen-vs': '2026-12-01', // every /star-citizen-vs/* page (shared template)
};

export default function sitemap(): MetadataRoute.Sitemap {
  const versusRoutes = GAMES.filter((g) => g.id !== 'star-citizen').map(
    (g) => `/star-citizen-vs/${g.id}`,
  );
  const routes = [
    '',
    '/comparison',
    '/star-citizen',
    '/is-star-citizen-worth-it',
    '/is-star-citizen-a-scam',
    '/star-citizen-player-count',
    '/best-space-games',
    ...versusRoutes,
  ];
  return routes.map((path) => {
    const date =
      PAGE_DATES[path] ??
      (path.startsWith('/star-citizen-vs/') ? PAGE_DATES['/star-citizen-vs'] : undefined);
    return {
      url: `${SITE_URL}${path}`,
      // Omit lastmod rather than guess when a page has no recorded date.
      ...(date ? { lastModified: new Date(`${date}T00:00:00Z`) } : {}),
      changeFrequency: path === '' ? 'weekly' : 'monthly',
      priority: path === '' ? 1 : path === '/star-citizen' ? 0.9 : 0.8,
    };
  });
}
