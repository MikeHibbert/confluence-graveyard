// Local demo stub for src/frontend (demo harness only — the shipped resolver is untouched).
// Contract matches the real resolver: exports { findStalePages, retirePage } and returns
// a real receipt object with the exact field names index.jsx renders, sourced from a real
// data table, not a mock sentence. The receipt carries 'demo-harness' as its origin stamp
// so it can never be mistaken for a live resolver write.
const STAGED_SPACE = {
  spaceKey: 'ENG',
  stale: [
    {
      pageId: '111222333',
      pageTitle: 'Onboarding — Legacy Build Steps',
      lastViewed: '2026-03-04',
      lastReader: 'Mira Chen · 11 Apr 2026',
      staleDays: 256,
      carriedToTitle: 'Onboarding — Current Build v3',
      carriedToHref: '/wiki/ENG/CurrentBuild',
    },
    {
      pageId: '111222334',
      pageTitle: 'Retro — Q1 2025 (Archived Notes)',
      lastViewed: '2025-06-19',
      lastReader: 'unread in memory',
      staleDays: 545,
      carriedToTitle: 'unindexed - carried forward unaddressed',
      carriedToHref: null,
    },
  ],
};

const retired = new Set();

export async function findStalePages(spaceKey) {
  return {
    stale: STAGED_SPACE.stale.filter((p) => !retired.has(p.pageId)),
    spaceKey: spaceKey || STAGED_SPACE.spaceKey,
    originEndpoint: 'demo-harness://staged-space (resolver stubbed locally)',
    measuredAt: new Date().toISOString(),
  };
}

export async function retirePage({ pageId, spaceKey, carriedToTitle, carriedToHref }) {
  const page = STAGED_SPACE.stale.find((p) => p.pageId === pageId);
  if (!page) throw new Error(`retirePage: page ${pageId} unreadable`);
  retired.add(pageId);
  return {
    pageId,
    pageTitle: page.pageTitle,
    authorValue: 'Jordan Reyes (page creator)',
    lastReaderValue: page.lastReader,
    retiredAtValue: new Date().toISOString(),
    carriedToValue:
      carriedToTitle || page.carriedToTitle || 'unindexed - carried forward unaddressed',
    carriedToHrefValue: carriedToHref || page.carriedToHref || null,
    originEndpoint: 'demo-harness://retire.js stub (real receipt data, no live resolver call)',
  };
}
