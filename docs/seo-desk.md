# SEO desk — bestspacesim.com

Shared to-do for Scott's SEO desk and for Claude Code on this repo. The SEO desk updates this file after each review. Claude Code reads it before any content, copy, metadata, schema, or SEO change, follows the Rules below, and when an Open item is finished moves that item to Done with the date and the PR or commit.

Last updated: 2026-12-01

## Rules

From Scott's SEO desk, 2026-12-01. These apply on this site.

- Referral code is `STAR-GCQJ-N6NC`. New accounts get 50,000 UEC at signup. Never change the code.
- Scott checks the code daily. All copy, meta, schema, and ads must say "checked daily" or "verified daily", never "monthly". Show a visible "last verified" date driven from one source: `src/lib/referral-verified.ts`, which reads `https://dayonecitizen.com/api/referral-verified`. Do not hardcode a second date.
- Keep site wording consistent with the live Google Ads: headline "Verified Daily"; callout "Code Checked Daily"; callouts "50,000 UEC Signup Bonus", "Free Starter Guides", "Unofficial Fan Guide", "Plain-English Steps". The ad says "No Purchase Needed", so pages must plainly say a free account gets the bonus and that playing needs a game package.
- `https://dayonecitizen.com/referral-code` is the one canonical referral page. No page on this site should target "star citizen referral code". Link to that URL instead. Cross-links stay in body copy only — not the footer, nav, or other link lists (see the SEO section of `CLAUDE.md`).
- Hub is `https://dayonecitizen.com`. Keep: starcitizenhelp.com, freeflyevent.com, iheldtheline.com, bestspacesim.com. Redirect after Jan 1 2027: highestfundedgame, o7meaning, o7citizen, pledgemeaning, 42ndsquadron, verifytheverse, screferralreward, screferralbonus (targets are in the SEO desk phase-out sheet, not in this repo). bestspacesim.com stays. Do not add those redirects here.
- Expired events: Free Fly ended November 27, 2026. Remove dated "upcoming" claims that have passed.
- Unofficial fan site. Do not add claims that are not already true. Fact-checked claims still go through the claims ledger named in `CLAUDE.md`.

## Open

Highest priority first. Finish an item by moving the whole checkbox to Done. Leave it here until then.

- [ ] **Passed Free Fly "live" and "upcoming" claims.** The desk records that Free Fly ended November 27, 2026. Do not invent the next window.
  - `src/components/FreeFlyBanner.tsx` lines 3–7 and 31–33: Foundation Festival window `2026-07-29` through `2026-08-10`, with the sentence "Star Citizen Free Fly is live — play free until {END_LABEL}". Line 17 already returns null outside that window, so the banner is hidden on 2026-12-01, but the dated "is live" claim is expired. Leave the banner hidden. Do not restore the August dates, and do not write a new end date until Scott names one (Waiting on Scott).
  - `src/app/page.tsx` line 452: the button label is "See upcoming Free Fly events". That "upcoming" claim has passed. Change the label so it still points at the tracker and does not say an event is upcoming. Keep the link on `FREE_FLY_URL` (`https://freeflyevent.com`).
  - These sentences name DefenseCon in 2026 and the Intergalactic Aerospace Expo in November as the typical windows. November 2026 is over. Keep them as the usual calendar (a few times a year, often May and November). Do not write that the November 2026 Free Fly is still ahead, and do not add a new date.
    - `src/app/page.tsx` line 32 (FAQ answer, also FAQ schema) and line 355
    - `src/app/star-citizen/page.tsx` lines 106 and 123
    - `src/app/is-star-citizen-worth-it/page.tsx` line 30 (FAQ answer, also FAQ schema)
    - `src/app/star-citizen-vs/[slug]/page.tsx` line 76 (FAQ answer, also FAQ schema, every vs URL)
    - `src/data/page-sources.generated.json` lines 27 and 162 carry the same Free Fly claim. If that wording changes, update the claims ledger too (`../docs/claims/`, see `CLAUDE.md`). Do not edit only the generated JSON.
  - Leave the "tracks the next Free Fly window" links to freeflyevent.com. They describe the tracker: `src/app/is-star-citizen-a-scam/page.tsx` line 226, `src/app/is-star-citizen-worth-it/page.tsx` line 148, `src/app/star-citizen/page.tsx` line 359, `src/app/star-citizen-player-count/page.tsx` line 179.

- [ ] **Send "star citizen referral code" to the canonical page.** No title, H1, meta description, or keyword list on this site uses that query (`src/app/layout.tsx` keywords are lines 34–44), and nothing links to `https://dayonecitizen.com/referral-code`. The blocks below still read like a referral-code page. In body copy, link that URL and replace headings that are the query. Keep the enlist CTA and the code `STAR-GCQJ-N6NC`. Do not add the link in `src/components/Footer.tsx` or `src/components/NavBar.tsx`.
  - `src/app/page.tsx` lines 143–163: the getting-started paragraph, the screenshot caption on line 154, and the button label "Enlist with Referral Code" on line 162.
  - `src/app/star-citizen/page.tsx` lines 309–321: the H2 "Sign up with referral STAR-GCQJ-N6NC" is line 310.
  - `src/app/star-citizen-vs/[slug]/page.tsx` lines 238–242: the H2 "Play free with referral STAR-GCQJ-N6NC" is line 239. This template is every vs URL, including Elite Dangerous and Starfield.
  - `src/app/is-star-citizen-worth-it/page.tsx` lines 26 (FAQ answer and FAQ schema), 108–109, 131–134 (image alt on line 132), and 210.
  - `src/app/is-star-citizen-a-scam/page.tsx` lines 191–197 is the affiliate disclosure, not a referral landing page. Leave the disclosure. One body link to the canonical page is enough. Do not retitle that page.

- [ ] **Say the code is checked daily wherever the code is explained.** Repo search on 2026-12-01: the old phrase "verified live monthly with dated receipts" is already "checked live daily with dated receipts" in `src/app/is-star-citizen-a-scam/page.tsx` line 196 (commit `f9aaf70`). No other copy, meta, or schema says the check is monthly. The only other `monthly` is `src/app/sitemap.ts` line 23 (`changeFrequency` on non-home URLs). That is a sitemap hint, not a referral-check claim. Leave it.
  - Visible "Checked daily" and the shared date already render from `src/components/CodeLastVerified.tsx` line 6, used in `src/components/Footer.tsx` lines 59–60 (every page) and `src/app/page.tsx` line 448 (home Free Fly box). The date source is `src/lib/referral-verified.ts` lines 5 and 10–22.
  - These blocks still show the code with no "checked daily" or "verified daily" line. Add the existing `CodeLastVerified` component. Do not hardcode a date.
    - `src/app/page.tsx` lines 143–163 (the Free Fly box at line 448 already has the component)
    - `src/app/is-star-citizen-worth-it/page.tsx` line 26 (FAQ and schema), lines 108–109, and line 210
    - `src/app/star-citizen/page.tsx` lines 310–321
    - `src/app/star-citizen-vs/[slug]/page.tsx` line 76 (FAQ and schema) and lines 239–242
  - Where that copy says a free account gets 50,000 UEC, also say that playing needs a game package or a Free Fly window.

- [ ] **IDEA-009 — vs-Elite Dangerous 2026 queries, and the 0-click Starfield and player-count pages at positions 8–10.** Ideas board row with `target_site` bestspacesim.com. GSC window 2026-09-01 to 2026-11-30. Property context: 24 clicks / 2,510 impressions / position 8.83. The phase-out sheet says keep this site and tighten these pages. One template serves every vs URL: `src/app/star-citizen-vs/[slug]/page.tsx`. Write titles and descriptions a person would click, matching the query, on that existing URL. Do not add a second URL, and do not add a factual claim that is not already on the page.
  - **Elite Dangerous 2026.** Queries: "star citizen vs elite dangerous 2026" 8 clicks / 158 impressions / 5.06% CTR / position 6.20; "elite dangerous vs star citizen 2026" 3 clicks / 111 impressions / position 6.52. Page `/star-citizen-vs/elite-dangerous`: 17 clicks / 716 impressions / position 9.17. The title is built at line 25 as `Star Citizen vs ${opp.title} (2026)`, so the reverse order is missing. The description at line 26 is one generic sentence for every opponent. The H1 at lines 111–113 is "Star Citizen vs {title}"; the year is only in the eyebrow at line 109. For the `elite-dangerous` slug, put both query orders in the title or description, and say what the 2026 comparison decides. Plain-language twin: `public/llms.txt` line 14.
  - **Starfield, 0 clicks, positions 8–10.** Page `/star-citizen-vs/starfield`: 0 clicks / 376 impressions / position 8.56. Queries: "starfield vs star citizen" 0 clicks / 131 impressions / position 9.07; "star citizen vs starfield" 0 clicks / 108 impressions / position 8.81. Same title and H1 gap (lines 22–33 and 111–113): neither order appears. Verdict copy is fed by `src/data/games.ts` lines 220–234 (`tagline`, `bestFor`). Plain-language twin: `public/llms.txt` line 18.
  - **Player count, 0 clicks, position 9.97.** Page `/star-citizen-player-count`: 0 clicks / 498 impressions / position 9.97, for "star citizen player count". Title at `src/app/star-citizen-player-count/page.tsx` line 8 is "Star Citizen Player Count 2026, Explained". The H1 at lines 121–123 is "How many people play Star Citizen?" — "player count" is not in the H1. The description (lines 9–10) and the opening (lines 128–136) lead with "no official" rather than the query. The article schema headline at line 83 is closer: "Star Citizen Player Count 2026 — Why No Official Number Exists". Align the H1 or the first sentence, and the meta description, so the snippet leads with "Star Citizen player count" and the honest answer. Plain-language twin: `public/llms.txt` line 13.
  - Same ideas row, after the three above. `/is-star-citizen-worth-it`: 0 clicks / 47 impressions / position 9.83 for "is star citizen worth it 2026". The title already matches (`src/app/is-star-citizen-worth-it/page.tsx` line 13); the description on line 15 does not say 2026. Still on the vs template in that window: "elite dangerous vs star citizen" (no year) 0 clicks / 86 impressions / position 15.14; "x4 vs star citizen" 0 clicks / 59 impressions / position 7.85. "star citizen vs x4 foundations" is a listed target query on the same row.

## Waiting on Scott

Claude Code should not guess these. Leave the copy as it is until Scott answers.

- Next Free Fly dates. The banner stays off until there is a real window. The last event the desk has ended November 27, 2026. The Foundation Festival dates in `src/components/FreeFlyBanner.tsx` (July 29–August 10, 2026) are already over.
- Is the First Flight Pack still $45 on sale ($60 list)? The copy is pinned to "as of October 2026", and today is 2026-12-01. Do not change the price until it is confirmed. Lines: `src/app/page.tsx` 32, 123–124, and 136; `src/app/is-star-citizen-worth-it/page.tsx` 26, 104, and 126; `src/app/is-star-citizen-a-scam/page.tsx` 56 and 63; `src/app/star-citizen-vs/[slug]/page.tsx` 72.
- The account figure "over 6.5 million as of mid-2026" is in `src/app/star-citizen-player-count/page.tsx` line 18. Mid-2026 is past. Confirm the current tracker figure before anyone updates it. The "May 24, 2026 / $1 billion" lines are historical and can stay.
- The fallback "last verified" date in `src/lib/referral-verified.ts` line 8 is November 17, 2026, and it is used only if the hub fetch fails. Do not bump it from this file. The live date comes from the daily check via `https://dayonecitizen.com/api/referral-verified`.
- bestspacesim.com stays (phase-out sheet: keep). There is no redirect work in this repo. The Jan 1 2027 redirects are other domains.

## Done

None yet.

When an Open item is finished, move it here. Keep the original wording, and add the date plus the PR or commit. Example: `2026-12-01 — Passed Free Fly claims. PR #123, commit abc1234.`

Never delete an item the SEO desk wrote, including after it moves here.
