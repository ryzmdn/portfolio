'use server'

import { redirect } from 'next/navigation'

export interface SubscribeState {
  status: 'idle' | 'error'
  message: string
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function subscribe(
  _prevState: SubscribeState,
  formData: FormData,
): Promise<SubscribeState> {
  const honeypot = formData.get('website')
  if (typeof honeypot === 'string' && honeypot.trim().length > 0) {
    return {
      status: 'error',
      message: 'Unable to process your request.',
    }
  }

  const rawEmail = formData.get('email')
  const email =
    typeof rawEmail === 'string' ? rawEmail.trim().toLowerCase() : ''

  if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
    return {
      status: 'error',
      message: 'Please enter a valid email address.',
    }
  }

  const apiKey = process.env.RESEND_API_KEY
  const audienceId = process.env.RESEND_AUDIENCE_ID

  if (!apiKey || !audienceId) {
    return {
      status: 'error',
      message:
        'Newsletter subscription is currently unavailable. Please try again later.',
    }
  }

  let succeeded = false

  try {
    const response = await fetch(
      `https://api.resend.com/audiences/${audienceId}/contacts`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          unsubscribed: false,
        }),
        cache: 'no-store',
      },
    )

    if (!response.ok) {
      return {
        status: 'error',
        message: 'Could not complete subscription. Please try again later.',
      }
    }

    succeeded = true
  } catch {
    return {
      status: 'error',
      message: 'Network error while subscribing. Please try again later.',
    }
  }

  if (succeeded) {
    redirect('/thank-you')
  }

  return {
    status: 'error',
    message: 'Could not complete subscription. Please try again later.',
  }
}
