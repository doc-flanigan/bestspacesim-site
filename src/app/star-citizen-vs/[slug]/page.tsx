import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CTAButton } from '@/components/CTAButton';
import { SecondaryButton } from '@/components/SecondaryButton';
import { BreadcrumbsJsonLd } from '@/components/BreadcrumbsJsonLd';
import { PageSources } from '@/components/PageSources';
import { GAMES, type Game } from '@/data/games';
import { HUB_URL } from '@/lib/links';
import { LIVE_BUILD as LIVE_BUILD_INFO } from '@/data/live-build';

const SC = GAMES.find((g) => g.id === 'star-citizen')!;

// Two separate dates, so the header never claims an "Updated" date older than
// the build it names. UPDATED: last substantive edit to these pages.
// PRICES_READ: the day every priceSource in src/data/games.ts was last read (keep
// it in step with priceRead there).
const UPDATED = 'December 28, 2026';
const PRICES_READ = 'December 28, 2026';
// Live build: read from the site-wide constant (src/data/live-build.ts), which
// names its ledger claim.
const LIVE_BUILD = `Alpha ${LIVE_BUILD_INFO.version}`;
const LIVE_BUILD_DATE = LIVE_BUILD_INFO.released;

// Plain link for signup and new-player-bonus questions. Network rule: only
// dayonecitizen.com/referral-code targets the referral term, so this site never
// puts that term in a heading or title (SEO & AEO Desk, 2026-12-02).
const SIGNUP_HELP_URL = 'https://dayonecitizen.com/referral-code';

function opponentBySlug(slug: string): Game | undefined {
  return GAMES.find((g) => g.id === slug && g.id !== 'star-citizen');
}

// Per-matchup answer-first title and snippet (Grok audit 2026-12-01,
// item 5: /star-citizen-vs/starfield had 221 impressions, 0 clicks, position ~9).
// `title` is absolute (no site suffix) so it fits in the result.
// Do NOT add elite-dangerous here: its default title already earns the clicks
// for the "star citizen vs elite dangerous 2026" queries (SEO & AEO Desk,
// 2026-12-02). Quick answers for every matchup live in MATCHUP_DEPTH.
const VS_OVERRIDES: Record<string, { title: string; description: string }> = {
  starfield: {
    title: 'Star Citizen vs Starfield: Sim Universe or Solo RPG? (2026)',
    description:
      'Short answer: Starfield is a finished single-player RPG; Star Citizen is a seamless online space sim, still in alpha. Which to pick, and why.',
  },
  'x4-foundations': {
    title: 'X4 Foundations vs Star Citizen: Solo Empire or Online Sim? (2026)',
    description:
      'Short answer: X4 is a single-player sandbox where you build a trade and war empire; Star Citizen is an online space sim you fly and walk in first person, still in alpha.',
  },
};

type GoalRow = { goal: string; sc: string; opp: string };
type Depth = {
  /** "Quick answer" at the top of the page. Keep it to 40-50 words. */
  lead: string;
  pickSc: string[];
  pickOpp: string[];
  byGoal: GoalRow[];
};

// Decision sections, built only from facts we can source: the claims ledger
// for Star Citizen, Steam store data (read 2026-12-28) and the game data in
// src/data/games.ts for the other game. Competitor-driven (starcitizenreferrals.com,
// theimpound.com vs-Elite pages), but organised by what the player wants, not padded.
const MATCHUP_DEPTH: Record<string, Depth> = {
  'elite-dangerous': {
    lead: 'Pick Elite Dangerous for a finished space sim with a 1:1 scale Milky Way and a Solo mode. Pick Star Citizen to fly, land, walk and fight in one online world. It is still in alpha, runs only on Windows PC, and needs a game package outside Free Fly events.',
    pickSc: [
      'You want to leave your seat, walk through your ship and step out onto a moon or into a city, with no loading screen between space and the surface.',
      'You want on-foot FPS combat and ship combat in the same game.',
      'You want to play alongside other people in one persistent universe. Three star systems are live: Stanton, Pyro and Nyx.',
      'You want to try it before you pay: during a Free Fly event, a free account can play the full game.',
      `You can live with alpha software. The live build is ${LIVE_BUILD}, and features still change from patch to patch.`,
    ],
    pickOpp: [
      'You want to explore a 1:1 scale Milky Way: far more places than Star Citizen’s three live systems.',
      'You want a finished game with a stable client, not an alpha.',
      'You want to play alone: Elite has a Solo mode as well as open multiplayer.',
      `You want the cheaper start: $19.99 list on Steam ($4.99 on sale on ${PRICES_READ}), against $45 on sale ($60 list) for Star Citizen’s First Flight Pack.`,
      'You care more about flight and long trips than about on-foot play. Elite’s on-foot content (Odyssey) feels added on.',
    ],
    byGoal: [
      { goal: 'Exploring', sc: 'Three live systems (Stanton, Pyro, Nyx), with planets and moons you can land on', opp: 'A 1:1 scale Milky Way, with planetary landings' },
      { goal: 'Playing alone', sc: 'Online only; you can fly solo, but always in the shared universe', opp: 'Solo mode, or open multiplayer' },
      { goal: 'Playing with friends', sc: 'Crew one ship together in the same persistent universe', opp: 'Supported, but player-to-player play is thinner than the galaxy’s size suggests' },
      { goal: 'Fighting on foot', sc: 'Yes, FPS combat is part of the core game', opp: 'Partly, through the Odyssey content' },
      { goal: 'Game state', sc: `Alpha (live build ${LIVE_BUILD}, ${LIVE_BUILD_DATE})`, opp: 'Released 2014' },
      { goal: 'Platform', sc: 'Windows PC only, through the RSI Launcher', opp: 'Windows PC on Steam' },
    ],
  },
  starfield: {
    lead: 'Pick Starfield for a finished single-player Bethesda RPG with quests, companions and a story. Pick Star Citizen to fly from a planet’s surface to orbit yourself, in an online universe shared with other players. Starfield is complete today. Star Citizen is still in alpha, with bugs to match.',
    pickSc: [
      'You want to fly from orbit to the ground yourself, with no loading screen between space and a planet’s surface.',
      'You want to play with other people in one persistent online universe.',
      'You want a player-driven economy and careers like mining, hauling and salvage.',
      'You want to try it before you pay: during a Free Fly event, a free account can play the full game.',
      `You can live with alpha software. The live build is ${LIVE_BUILD}.`,
    ],
    pickOpp: [
      'You want a finished single-player RPG with quests, companions and a story.',
      'You like designing ships: Starfield’s ship builder is one of its strengths.',
      'You want mods.',
      'You play on Xbox or have Game Pass. Star Citizen is Windows PC only and is not on Game Pass.',
      'You don’t mind loading screens between space and planet surfaces.',
    ],
    byGoal: [
      { goal: 'Story', sc: 'No main story campaign in the online game', opp: 'A full single-player RPG campaign' },
      { goal: 'Playing with friends', sc: 'Same persistent online universe', opp: 'Single-player only' },
      { goal: 'Space to surface', sc: 'Seamless, no loading screens', opp: 'Loading screens between space and the surface' },
      { goal: 'Game state', sc: `Alpha (live build ${LIVE_BUILD}, ${LIVE_BUILD_DATE})`, opp: 'Released 2023' },
      { goal: 'Platform', sc: 'Windows PC only, through the RSI Launcher', opp: 'Windows PC on Steam, Xbox, Game Pass' },
    ],
  },
  'x4-foundations': {
    lead: 'Pick X4: Foundations for a single-player sandbox where you grow from one ship to stations, trade and whole fleets, with mod support. Pick Star Citizen to fly, land, walk and fight in first person, online with other players. X4 is finished. Star Citizen is still in alpha.',
    pickSc: [
      'You want to fly one ship in first person, walk around it, and fight on foot.',
      'You want to land on planets and moons without a loading screen.',
      'You want to play with other people in one persistent online universe.',
      'You want to try it before you pay: during a Free Fly event, a free account can play the full game.',
      `You can live with alpha software. The live build is ${LIVE_BUILD}.`,
    ],
    pickOpp: [
      'You want to play alone, at your own pace: X4 is single-player only.',
      'You want to run an empire: build stations, set up trade, and command whole fleets.',
      'You want strong mod support.',
      'You play on Linux: X4’s Steam version runs on Windows and Linux. Star Citizen is Windows only.',
      'You want a finished game rather than an alpha.',
    ],
    byGoal: [
      { goal: 'Scale of play', sc: 'One pilot, or one crew on a bigger ship', opp: 'From one ship up to an empire of stations and fleets' },
      { goal: 'Playing with friends', sc: 'Same persistent online universe', opp: 'Single-player only' },
      { goal: 'Planetary landing', sc: 'Seamless landings on planets and moons', opp: 'No' },
      { goal: 'Game state', sc: `Alpha (live build ${LIVE_BUILD}, ${LIVE_BUILD_DATE})`, opp: 'Released 2018' },
      { goal: 'Platform', sc: 'Windows PC only, through the RSI Launcher', opp: 'Windows and Linux on Steam' },
    ],
  },
  'no-mans-sky': {
    lead: 'Pick No Man’s Sky for a relaxed sandbox where you build bases and explore, alone or with friends. Pick Star Citizen for a deeper sim with cockpit and on-foot combat in one shared online universe. No Man’s Sky is friendly to new players. Star Citizen is still in alpha.',
    pickSc: [
      'You want a true space sim. No Man’s Sky plays more like an exploration RPG, and its combat is light by sim standards.',
      'You want on-foot FPS combat and cockpit ship combat to be core parts of the game.',
      'You want to share one persistent universe with other players, with careers like mining, hauling and salvage.',
      'You want to try it before you pay: during a Free Fly event, a free account can play the full game.',
      `You can live with alpha software. The live build is ${LIVE_BUILD}, and features still change from patch to patch.`,
    ],
    pickOpp: [
      'You want a calm game to build and explore in. Base-building is one of its strengths.',
      'You want to play alone or in co-op. It has single-player and online co-op.',
      'You are new to space games. It is easier to learn than Star Citizen.',
      'You play on a Mac: the Steam version runs on Windows and Mac. Star Citizen is Windows only.',
      `You want a finished game with a one-time price: $59.99 list on Steam ($23.99 on sale on ${PRICES_READ}).`,
    ],
    byGoal: [
      { goal: 'Exploring', sc: 'Three live systems (Stanton, Pyro, Nyx), with planets and moons you can land on', opp: 'A procedurally generated universe, though the variety thins out over time' },
      { goal: 'Playing alone', sc: 'Online only; you can fly solo, but always in the shared universe', opp: 'Yes, it has a single-player mode' },
      { goal: 'Playing with friends', sc: 'Crew one ship together in the same persistent universe', opp: 'Yes, online co-op' },
      { goal: 'Combat', sc: 'Cockpit ship combat and on-foot FPS combat', opp: 'Both, but lighter than in a full sim' },
      { goal: 'Game state', sc: `Alpha (live build ${LIVE_BUILD}, ${LIVE_BUILD_DATE})`, opp: 'Released 2016' },
      { goal: 'Platform', sc: 'Windows PC only, through the RSI Launcher', opp: 'Windows and Mac on Steam' },
    ],
  },
  'eve-online': {
    lead: 'Pick EVE Online for a free-to-play MMO built on player politics, trade and large-scale war. Pick Star Citizen to sit in the cockpit, then land, walk and fight on foot. EVE has no cockpit flight. Star Citizen is still in alpha and needs a game package outside Free Fly events.',
    pickSc: [
      'You want to fly from the cockpit. EVE has no cockpit-perspective flight.',
      'You want to leave your ship, walk around and fight on foot. EVE has no on-foot combat.',
      'You want to land on planets and moons yourself, with no loading screen.',
      'You want hands-on careers like mining, hauling and salvage.',
      `You can live with alpha software. The live build is ${LIVE_BUILD}, and features still change from patch to patch.`,
    ],
    pickOpp: [
      'You want player politics and a player economy above all. No other game we rank matches EVE there.',
      'You want one single-shard world with thousands of star systems, where player corporations fight real wars.',
      `You want to start for free at any time. EVE was free-to-play on Steam when we checked on ${PRICES_READ}, with an optional paid Omega subscription.`,
      'You play on a Mac: the Steam version runs on Windows and Mac. Star Citizen is Windows only.',
      'You don’t mind a steep learning curve and a lot of spreadsheets.',
    ],
    byGoal: [
      { goal: 'Flying', sc: 'You fly in first person, from the cockpit', opp: 'No cockpit-perspective flight' },
      { goal: 'Fighting on foot', sc: 'Yes, FPS combat is part of the core game', opp: 'No' },
      { goal: 'Planetary landing', sc: 'Seamless landings on planets and moons', opp: 'No' },
      { goal: 'Trade and politics', sc: 'Player-driven economy, with mining, hauling and salvage careers', opp: 'Run by players: corporations, markets and wars' },
      { goal: 'Cost to start', sc: `$45 on sale ($60 list) on ${PRICES_READ}, or free during a Free Fly event`, opp: 'Free-to-play, with an optional Omega subscription' },
      { goal: 'Game state', sc: `Alpha (live build ${LIVE_BUILD}, ${LIVE_BUILD_DATE})`, opp: 'Released 2003' },
      { goal: 'Platform', sc: 'Windows PC only, through the RSI Launcher', opp: 'Windows and Mac on Steam' },
    ],
  },
};

export function generateStaticParams() {
  return GAMES.filter((g) => g.id !== 'star-citizen').map((g) => ({ slug: g.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const opp = opponentBySlug(slug);
  if (!opp) return { robots: { index: false, follow: false } };
  const o = VS_OVERRIDES[opp.id];
  const title = o?.title ?? `Star Citizen vs ${opp.title} (2026)`;
  const description = o?.description ?? `Star Citizen vs ${opp.title} in 2026 — a feature-by-feature comparison of scale, flight, economy, and price, plus which space sim is the right pick for you.`;
  return {
    title: o ? { absolute: title } : title,
    description,
    alternates: { canonical: `/star-citizen-vs/${opp.id}` },
    openGraph: { title, description, type: 'article',
      images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'Best Space Sim Games 2026 — independent rankings (unofficial fan site)' }] },
  };
}

const FEATURES: { key: keyof Game['features']; label: string }[] = [
  { key: 'livingUniverse', label: 'Living, persistent universe' },
  { key: 'shipCombat', label: 'Ship combat' },
  { key: 'fpsCombat', label: 'On-foot / FPS combat' },
  { key: 'planetaryLanding', label: 'Seamless planetary landing' },
  { key: 'economy', label: 'Player-driven economy' },
  { key: 'coop', label: 'Co-op with friends' },
  { key: 'modSupport', label: 'Mod support' },
];

function Mark({ v }: { v: 'yes' | 'partial' | 'no' }) {
  if (v === 'yes') return <span className="font-semibold text-purple">✓ Yes</span>;
  if (v === 'partial') return <span className="text-offwhite/60">◐ Partial</span>;
  return <span className="text-muted">— No</span>;
}

function PriceCell({ g }: { g: Game }) {
  return (
    <>
      {g.priceShort}
      <span className="block text-xs text-muted">
        <a href={g.priceSource.url} target="_blank" rel="noopener noreferrer" className="hover:text-offwhite">
          {g.priceSource.label}
        </a>
        {g.priceRead ? `, read ${g.priceRead}` : ''}
      </span>
    </>
  );
}

function lc(s: string) {
  return s.charAt(0).toLowerCase() + s.slice(1);
}

export default async function VersusPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const opp = opponentBySlug(slug);
  if (!opp) notFound();

  const depth = MATCHUP_DEPTH[opp.id];

  const oppPrice =
    opp.priceUSD === 0
      ? `${opp.title} is free-to-play, with an optional paid Omega subscription.`
      : `${opp.title} is ${opp.priceShort} on ${opp.priceSource.label}${opp.priceRead ? ` (read ${opp.priceRead})` : ''}.`;

  const faqs = [
    {
      q: `Is Star Citizen better than ${opp.title}?`,
      a: `It depends on what you want. Star Citizen is the deeper living universe: seamless flight, FPS combat and a player economy in one shared world, but it is still in alpha. ${opp.title} is the better pick for ${lc(opp.bestFor).replace(/\.$/, '')}.`,
    },
    {
      q: `Is ${opp.title} or Star Citizen worth it right now?`,
      a: `Both are worth it for different players. Star Citizen is the pick if you want an ambitious, evolving universe and can tolerate alpha rough edges (the live build is ${LIVE_BUILD}). ${opp.title} is the safer, more finished choice for ${lc(opp.bestFor)}`,
    },
    {
      q: `Which is cheaper, Star Citizen or ${opp.title}?`,
      a: `${oppPrice} Star Citizen's one starter package, the First Flight Pack, is $45 on sale ($60 list) on the RSI store, read ${PRICES_READ}. During a Free Fly event a free account can play Star Citizen at no cost, so trying it can cost nothing.`,
    },
    {
      q: 'Can you play Star Citizen for free?',
      a: 'Yes, during a Free Fly event. Cloud Imperium runs them several times a year. In 2026 there were five: Coramor in February, Captains of Industry in April, DefenseCon in May, Foundation Festival from late July and the Intergalactic Aerospace Expo (IAE) in November. During each window, anyone with a free account can play the full game at no cost. Outside an event, playing needs a game package.',
    },
  ];

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  const cols = [SC, opp];

  return (
    <>
      <BreadcrumbsJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Comparison', url: '/comparison' },
          { name: `Star Citizen vs ${opp.title}`, url: `/star-citizen-vs/${opp.id}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero + verdict */}
      <section className="mx-auto max-w-4xl px-4 pt-12 sm:px-6 sm:pt-16">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple">
          Head-to-head
        </p>
        <h1 className="mt-3 text-balance font-display text-4xl font-semibold leading-tight text-offwhite sm:text-5xl md:text-6xl">
          Star Citizen vs {opp.title}
        </h1>
        <p className="mt-4 text-sm text-muted">
          Page updated {UPDATED} · Star Citizen live build: {LIVE_BUILD} (released {LIVE_BUILD_DATE}) ·
          Prices last read {PRICES_READ}
        </p>

        <div
          className="mt-5 rounded-2xl border border-purple/40 bg-greenMid/40 p-5 sm:p-8"
          data-quick-answer
        >
          <h2 className="text-[11px] font-semibold uppercase tracking-wider text-purple">
            Quick answer
          </h2>
          <p className="mt-2 text-pretty text-base leading-relaxed text-offwhite/90 sm:text-lg">
            {depth?.lead ?? (
              <>
                <strong className="text-offwhite">Choose Star Citizen</strong> if you want the
                most ambitious living universe in the genre — seamless flight, FPS, and a shared
                player economy in one world, still in alpha.{' '}
                <strong className="text-offwhite">Choose {opp.title}</strong> if you want{' '}
                {lc(opp.bestFor)}
              </>
            )}
          </p>
          <p className="mt-4 text-sm text-offwhite/70">
            No score on this page. The scores on our rankings are the site owner&apos;s
            editorial opinion, not a formula, so this matchup is decided on the facts in
            the table and the lists below.
          </p>
        </div>
      </section>

      {depth && (
        <section className="mx-auto mt-12 max-w-4xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-purple/40 bg-greenMid/30 p-6">
              <h2 className="font-display text-xl font-semibold text-offwhite">
                Pick Star Citizen if…
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-offwhite/90">
                {depth.pickSc.map((p) => (
                  <li key={p} className="flex gap-2"><span aria-hidden className="text-purple">→</span><span>{p}</span></li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-greenMid bg-greenMid/30 p-6">
              <h2 className="font-display text-xl font-semibold text-offwhite">
                Pick {opp.title} if…
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-offwhite/90">
                {depth.pickOpp.map((p) => (
                  <li key={p} className="flex gap-2"><span aria-hidden className="text-purple">→</span><span>{p}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Feature comparison table */}
      <section className="mx-auto mt-12 max-w-4xl px-4 sm:px-6">
        <h2 className="font-display text-2xl font-semibold text-offwhite sm:text-3xl">
          Star Citizen vs {opp.title}: feature by feature
        </h2>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-greenMid">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-greenMid bg-greenMid/40 text-xs uppercase tracking-wider text-offwhite/70">
                <th className="px-4 py-3">Feature</th>
                <th className="px-4 py-3">Star Citizen</th>
                <th className="px-4 py-3">{opp.title}</th>
              </tr>
            </thead>
            <tbody>
              {FEATURES.map((f) => (
                <tr key={f.key} className="border-b border-greenMid/40">
                  <td className="px-4 py-3 text-offwhite/85">{f.label}</td>
                  <td className="px-4 py-3"><Mark v={SC.features[f.key]} /></td>
                  <td className="px-4 py-3"><Mark v={opp.features[f.key]} /></td>
                </tr>
              ))}
              <tr className="border-b border-greenMid/40">
                <td className="px-4 py-3 text-offwhite/85">Multiplayer</td>
                <td className="px-4 py-3 text-offwhite/85">{SC.multiplayer ? 'Yes' : 'No'}</td>
                <td className="px-4 py-3 text-offwhite/85">{opp.multiplayer ? 'Yes' : 'No'}</td>
              </tr>
              <tr className="border-b border-greenMid/40">
                <td className="px-4 py-3 text-offwhite/85">Free to try</td>
                <td className="px-4 py-3 text-offwhite/85">{SC.freeToTry ? 'Yes — Free Fly events' : 'No'}</td>
                <td className="px-4 py-3 text-offwhite/85">{opp.freeToTry ? 'Yes' : 'No'}</td>
              </tr>
              <tr className="border-b border-greenMid/40">
                <td className="px-4 py-3 text-offwhite/85">Price</td>
                <td className="px-4 py-3 text-offwhite/85"><PriceCell g={SC} /></td>
                <td className="px-4 py-3 text-offwhite/85"><PriceCell g={opp} /></td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-offwhite/85">Released</td>
                <td className="px-4 py-3 text-offwhite/85">{SC.released}</td>
                <td className="px-4 py-3 text-offwhite/85">{opp.released}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted">
          Prices change with sales. Star Citizen&apos;s First Flight Pack is the one game
          package RSI sells; it includes the game and an Aurora Mk II starter ship.
        </p>
      </section>

      {depth && (
        <section className="mx-auto mt-12 max-w-4xl px-4 sm:px-6">
          <h2 className="font-display text-2xl font-semibold text-offwhite sm:text-3xl">
            By what you want to do
          </h2>
          <div className="mt-5 overflow-x-auto rounded-2xl border border-greenMid">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-greenMid bg-greenMid/40 text-xs uppercase tracking-wider text-offwhite/70">
                  <th className="px-4 py-3">If you want…</th>
                  <th className="px-4 py-3">Star Citizen</th>
                  <th className="px-4 py-3">{opp.title}</th>
                </tr>
              </thead>
              <tbody>
                {depth.byGoal.map((r, i) => (
                  <tr key={r.goal} className={i < depth.byGoal.length - 1 ? 'border-b border-greenMid/40' : ''}>
                    <td className="px-4 py-3 font-semibold text-offwhite/90">{r.goal}</td>
                    <td className="px-4 py-3 text-offwhite/85">{r.sc}</td>
                    <td className="px-4 py-3 text-offwhite/85">{r.opp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Pros / cons of each */}
      <section className="mx-auto mt-12 max-w-4xl px-4 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {cols.map((g) => (
            <div key={g.id} className="rounded-2xl border border-greenMid bg-greenMid/30 p-6">
              <h3 className="font-display text-lg font-semibold text-offwhite">{g.title}</h3>
              <p className="mt-1 text-sm text-offwhite/70">{g.tagline}</p>
              <h4 className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-purple">Strengths</h4>
              <ul className="mt-2 space-y-1.5 text-sm text-offwhite/90">
                {g.pros.map((p) => (
                  <li key={p} className="flex gap-2"><span aria-hidden className="text-purple">+</span><span>{p}</span></li>
                ))}
              </ul>
              <h4 className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-muted">Caveats</h4>
              <ul className="mt-2 space-y-1.5 text-sm text-offwhite/85">
                {g.cons.map((c) => (
                  <li key={c} className="flex gap-2"><span aria-hidden className="text-muted">–</span><span>{c}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Which should you play (matchups without a pick-if section) */}
      {!depth && (
        <section className="mx-auto mt-12 max-w-4xl px-4 sm:px-6">
          <h2 className="font-display text-2xl font-semibold text-offwhite sm:text-3xl">
            Which should you play?
          </h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-offwhite/85">
            <p>
              <strong className="text-offwhite">Pick Star Citizen</strong> if you want {lc(SC.bestFor)} And because Free Fly events let you play the full game for free, you can test that ambition before spending a cent.
            </p>
            <p>
              <strong className="text-offwhite">Pick {opp.title}</strong> if you want {lc(opp.bestFor)}
            </p>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="mx-auto mt-16 max-w-4xl px-4 sm:px-6">
        <div className="grid gap-6 rounded-3xl border border-purple/40 bg-gradient-to-br from-greenMid/80 to-deepGreen p-8 shadow-glow md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple">New to the game?</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-offwhite sm:text-3xl">
              Start with the plain-English beginner guide
            </h2>
            <p className="mt-3 text-offwhite/80">
              dayonecitizen.com walks new players through their first hour — controls, careers, and where to start.
            </p>
            <div className="mt-5">
              <SecondaryButton>Open the beginner&apos;s guide → dayonecitizen.com</SecondaryButton>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple">Want to try Star Citizen?</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-offwhite sm:text-3xl">
              Create a free account
            </h2>
            <p className="mt-3 text-offwhite/80">
              A free RSI account gets the 50,000 UEC new-player bonus. Playing needs a game
              package, except during a Free Fly event, when a free account can play at no cost.{' '}
              <a href={SIGNUP_HELP_URL} target="_blank" rel="noopener noreferrer" className="text-purple hover:text-purple-dark">
                How signup and the bonus work
              </a>
              .
            </p>
            <div className="mt-5">
              <CTAButton trackingLabel={`vs-${opp.id}`}>Create an account</CTAButton>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto mt-12 max-w-4xl px-4 sm:px-6">
        <h2 className="font-display text-2xl font-semibold text-offwhite sm:text-3xl">
          Frequently asked questions
        </h2>
        <div className="mt-5 space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="rounded-2xl border border-greenMid bg-greenMid/30 p-5">
              <h3 className="font-semibold text-offwhite">{q}</h3>
              <p className="mt-2 text-sm text-offwhite/85">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Other matchups */}
      <section className="mx-auto mt-12 max-w-4xl px-4 pb-4 sm:px-6">
        <h2 className="text-[11px] font-semibold uppercase tracking-wider text-purple">
          More Star Citizen matchups
        </h2>
        <div className="mt-3 flex flex-wrap gap-3">
          {GAMES.filter((g) => g.id !== 'star-citizen' && g.id !== opp.id).map((g) => (
            <Link
              key={g.id}
              href={`/star-citizen-vs/${g.id}`}
              className="rounded-full border border-purple/40 px-4 py-2 text-sm text-offwhite/85 transition hover:border-purple hover:bg-purple/10"
            >
              Star Citizen vs {g.title} →
            </Link>
          ))}
        </div>
        <p className="mt-5 text-sm text-muted">
          Or see the{' '}
          <Link href="/comparison" className="text-purple hover:text-purple-dark">full feature comparison</Link>{' '}
          and our{' '}
          <Link href="/star-citizen" className="text-purple hover:text-purple-dark">Star Citizen review</Link>.{' '}
          New player? Visit{' '}
          <a href={HUB_URL} target="_blank" rel="noreferrer" className="text-purple hover:text-purple-dark">dayonecitizen.com</a>.
        </p>
      </section>

      <PageSources route="/star-citizen-vs" />
    </>
  );
}
