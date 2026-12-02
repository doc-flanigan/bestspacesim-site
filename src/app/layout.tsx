import type { Metadata } from 'next';
import { Inter, Orbitron } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import { NavBar } from '@/components/NavBar';
import { Footer } from '@/components/Footer';
import { FreeFlyBanner } from '@/components/FreeFlyBanner';
import { AUTHOR, ORG_ID, WEBSITE_ID } from '@/lib/links';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const orbitron = Orbitron({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-orbitron',
  weight: ['500', '600', '700', '800'],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://bestspacesim.com';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Best Space Sim Games 2026 — Top Picks Ranked',
    template: '%s · bestspacesim.com',
  },
  description:
    "Looking for the best space simulation game? We rank the top space sims of 2026 including Star Citizen, Elite Dangerous, No Man's Sky, and more.",
  applicationName: 'bestspacesim.com',
  authors: [{ name: 'Doc_Flanigan' }],
  keywords: [
    'best space sim',
    'best space simulation game',
    'space sim 2026',
    'Star Citizen',
    'Elite Dangerous',
    "No Man's Sky",
    'EVE Online',
    'X4 Foundations',
    'Starfield',
  ],
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'bestspacesim.com',
    title: 'Best Space Sim Games 2026',
    description:
      "Independent rankings of the top space sims of 2026 — Star Citizen, Elite Dangerous, No Man's Sky, EVE Online, X4, Starfield.",
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'Best Space Sim Games 2026 — independent rankings (unofficial fan site)' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Space Sim Games 2026',
    description:
      "Independent rankings of the top space sims of 2026 — Star Citizen, Elite Dangerous, No Man's Sky, EVE Online, X4, Starfield.",
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'Best Space Sim Games 2026 — independent rankings (unofficial fan site)' }],
  },
  robots: { index: true, follow: true },
};

// Brand entities (Grok audit 2026-12-01, item 4). Named "bestspacesim.com";
// sameAs points at the network hub; founder is the hub's Person entity.
const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'bestspacesim.com',
  url: 'https://bestspacesim.com',
  logo: 'https://bestspacesim.com/apple-icon.png',
  sameAs: ['https://dayonecitizen.com'],
  founder: AUTHOR,
  description:
    'Unofficial Star Citizen fan site that ranks the best space simulation games.',
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'bestspacesim.com',
  url: 'https://bestspacesim.com',
  publisher: { '@id': ORG_ID },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${orbitron.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{(function(){if(sessionStorage.getItem('lref'))return;var v,qs=new URLSearchParams(location.search),u=qs.get('utm_source')||qs.get('ref');if(u){v='param:'+u;}else if(document.referrer){var rh=document.referrer.split('://')[1]||document.referrer;rh=rh.split('/')[0];if(rh.indexOf('www.')===0){rh=rh.slice(4);}var lh=location.host;if(lh.indexOf('www.')===0){lh=lh.slice(4);}v=(rh&&rh!==lh)?document.referrer.slice(0,300):'direct';}else{v='direct';}sessionStorage.setItem('lref',v);})();}catch(e){}",
          }}
        />
        <FreeFlyBanner />
        <NavBar />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
