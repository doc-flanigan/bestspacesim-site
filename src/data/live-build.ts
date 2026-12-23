// The current LIVE Star Citizen build, in one place. Pages that say "the live
// build is…" read it from here instead of typing the version in, so a release
// pass is one edit here plus a copy check.
//
// Update it during the release pass from the official release notes ONLY, and
// keep it in step with the claims-ledger claim named in `claimId`
// (docs/claims/<claimId>.md), which gen-sources shows in each page's Sources.

export const LIVE_BUILD = {
  /** Marketing version, e.g. "5.0". */
  version: '5.0',
  /** Release date as printed on the pages. */
  released: 'December 18, 2026',
  notesUrl: 'https://robertsspaceindustries.com/en/comm-link/Patch-Notes/21486-Star-Citizen-Alpha-50',
  claimId: 'current-alpha-version-5-0-0',
} as const
