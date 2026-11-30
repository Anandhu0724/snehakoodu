import 'server-only'
import { sendNotification, setVapidDetails } from 'web-push'
import { pool } from '@/lib/db'

type PushSubscriptionRow = {
  endpoint: string
  p256dh: string
  auth: string
}

export function getVapidPublicKey() {
  const publicKey = process.env.VAPID_PUBLIC_KEY
  if (!publicKey || !process.env.VAPID_PRIVATE_KEY || !process.env.VAPID_SUBJECT) {
    throw new Error('Web push is not configured.')
  }
  return publicKey
}

export async function sendPledgePushNotification(category: string) {
  const publicKey = process.env.VAPID_PUBLIC_KEY
  const privateKey = process.env.VAPID_PRIVATE_KEY
  const subject = process.env.VAPID_SUBJECT
  if (!publicKey || !privateKey || !subject) return

  setVapidDetails(subject, publicKey, privateKey)
  const { rows } = await pool.query<PushSubscriptionRow>(
    'SELECT endpoint, p256dh, auth FROM public.push_subscriptions',
  )

  await Promise.allSettled(rows.map(async (subscription) => {
    try {
      await sendNotification(
        { endpoint: subscription.endpoint, keys: { p256dh: subscription.p256dh, auth: subscription.auth } },
        JSON.stringify({
          title: 'New contribution received',
          body: `A new contribution was pledged in ${category}. Open the admin portal to review it.`,
          url: '/admin',
        }),
      )
    } catch (error) {
      const statusCode = typeof error === 'object' && error !== null && 'statusCode' in error
        ? Number(error.statusCode)
        : undefined
      if (statusCode === 404 || statusCode === 410) {
        await pool.query('DELETE FROM public.push_subscriptions WHERE endpoint = $1', [subscription.endpoint])
      }
    }
  }))
}
