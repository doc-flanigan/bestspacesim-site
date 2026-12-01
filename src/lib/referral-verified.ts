// Network-wide "Code last verified" date. The single source is
// dayonecitizen.com/api/referral-verified (src/data/verification.ts in the
// dayonecitizen repo, bumped by `npm run verify-referral -- --attest` after
// Doc's daily check). Read server-side and revalidated hourly.
const SOURCE = 'https://dayonecitizen.com/api/referral-verified'

// Used only if the fetch fails.
const FALLBACK = { iso: '2026-11-17', display: 'November 17, 2026' }

export async function getReferralVerified(): Promise<{ iso: string; display: string }> {
  try {
    const res = await fetch(SOURCE, { next: { revalidate: 3600 } })
    if (res.ok) {
      const j = (await res.json()) as { verifiedOn?: string; display?: string }
      if (j.verifiedOn && /^\d{4}-\d{2}-\d{2}$/.test(j.verifiedOn) && j.display) {
        return { iso: j.verifiedOn, display: j.display }
      }
    }
  } catch {
    // fall through to the bundled date
  }
  return FALLBACK
}
