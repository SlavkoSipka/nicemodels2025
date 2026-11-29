// Netlify scheduled function: runs the sedcard reminder job every hour.
// Emails go out 24 hours before a sedcard expires and once after it expired.
// Scheduled functions only run on published production deploys.

export default async () => {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || '').replace(/\/$/, '')
  const secret = process.env.CRON_SECRET
  if (!base || !secret) {
    console.error('[sedcard-reminders] NEXT_PUBLIC_SITE_URL/URL or CRON_SECRET is not set')
    return
  }

  const res = await fetch(`${base}/api/cron/email/sedcard-reminders`, {
    method: 'POST',
    headers: { 'x-cron-secret': secret },
  })
  console.log(`[sedcard-reminders] ${res.status} ${await res.text()}`)
}

export const config = {
  schedule: '@hourly',
}
