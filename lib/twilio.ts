import 'server-only'
import { getTokenResponse } from '@vercel/connect'

const CONNECTOR_UID = 'twilio/snehakoodu-donor-sms'
const MESSAGE = `Dear Donor,
Greetings from NSS Unit 180, MBCCET! ❤️
Through സ്നേഹക്കൂട്, we aim to spread happiness and make a difference through small acts of kindness.
We warmly invite you to be a part of this initiative by donating anything you can, including clothes, books, stationery, household essentials, or other useful items.
Every contribution, however small, can bring a smile to someone's face and make a meaningful difference in their life.
Your little act of kindness can become someone's biggest happiness.
Thank you for being a part of this beautiful initiative!
With gratitude, NSS Unit 180 MBCCET, Kuttikkanam`

function toE164(phone: string) {
  const digits = phone.replace(/\D/g, '')
  if (phone.trim().startsWith('+')) return `+${digits}`
  if (digits.length === 10) return `+91${digits}`
  return `+${digits}`
}

export async function sendDonorSms(phone: string) {
  const response = await getTokenResponse(CONNECTOR_UID, { subject: { type: 'app' } })
  const metadata = response.metadata ?? {}
  const accountSid = String(metadata.accountSid ?? metadata.account_sid ?? metadata.twilioAccountSid ?? '')
  const from = String(metadata.from ?? metadata.fromNumber ?? metadata.from_number ?? metadata.phoneNumber ?? metadata.messagingServiceNumber ?? '')
  if (!accountSid || !from) throw new Error('Twilio sender details are not configured on the connector.')

  const body = new URLSearchParams({ To: toE164(phone), From: from, Body: MESSAGE })
  const twilioResponse = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`, {
    method: 'POST',
    headers: { Authorization: `Basic ${Buffer.from(`${accountSid}:${response.token}`).toString('base64')}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  })
  if (!twilioResponse.ok) throw new Error('Twilio could not send the confirmation SMS.')
  return true
}
