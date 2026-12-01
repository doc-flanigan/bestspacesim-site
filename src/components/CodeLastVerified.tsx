import { getReferralVerified } from '@/lib/referral-verified'

/** "Code last verified: <date> · Checked daily" — date from dayonecitizen.com (one source for the network). */
export default async function CodeLastVerified({ className = 'text-muted text-xs' }: { className?: string }) {
  const { display } = await getReferralVerified()
  return <p className={className}>Code last verified: {display} · Checked daily</p>
}
