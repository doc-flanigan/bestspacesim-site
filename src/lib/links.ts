export const REFERRAL_URL =
  process.env.NEXT_PUBLIC_REFERRAL_URL ??
  'https://www.robertsspaceindustries.com/enlist?referral=STAR-GCQJ-N6NC';

export const HUB_URL =
  process.env.NEXT_PUBLIC_HUB_URL ?? 'https://dayonecitizen.com';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://bestspacesim.com';

export const FREE_FLY_URL = 'https://freeflyevent.com';

// Stable JSON-LD ids. The Person is the hub's entity (same @id the hub uses),
// so search engines see one author across the network (Grok audit 2026-12-01).
export const ORG_ID = 'https://bestspacesim.com/#organization';
export const WEBSITE_ID = 'https://bestspacesim.com/#website';
export const PERSON_ID = 'https://dayonecitizen.com/#doc-flanigan';
export const AUTHOR = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Doc_Flanigan',
  url: 'https://dayonecitizen.com/about',
} as const;
