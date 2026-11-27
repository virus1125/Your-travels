'use server'

import { sendEnquiryNotification } from '@/src/lib/email/resend'
import {
  enquirySchema,
  firstErrors,
  HONEYPOT_FIELD,
  MIN_FILL_SECONDS,
  type EnquiryInput,
  type EnquiryState,
} from '@/src/lib/validation/enquiry'

/**
 * The public enquiry submission.
 *
 * Shaped for useActionState, so the form gets `pending` for free and still
 * works before hydration.
 *
 * This file is 'use server', so it may export nothing but async functions —
 * EnquiryState and initialEnquiryState live in the validation module for that
 * reason. Adding a `const` export here is a build error.
 */
export async function submitEnquiry(
  _prev: EnquiryState,
  formData: FormData
): Promise<EnquiryState> {
  /*
   * Spam checks first, before any parsing or email work.
   *
   * Both failures return the ordinary success state rather than an error: a bot
   * that is told it was blocked will adapt, whereas one that thinks it
   * succeeded moves on. A person can never trip either check.
   */
  if (String(formData.get(HONEYPOT_FIELD) ?? '').trim() !== '') {
    console.warn('[enquiry] honeypot filled — dropped')
    return { ok: true }
  }

  const startedAt = Number(formData.get('startedAt') ?? 0)
  const elapsed = (Date.now() - startedAt) / 1000
  if (startedAt > 0 && elapsed < MIN_FILL_SECONDS) {
    console.warn(`[enquiry] submitted in ${elapsed.toFixed(1)}s — dropped`)
    return { ok: true }
  }

  const parsed = enquirySchema.safeParse({
    name: formData.get('name') ?? '',
    email: formData.get('email') ?? '',
    phone: formData.get('phone') ?? '',
    destination: formData.get('destination') ?? '',
    packageSlug: formData.get('packageSlug') || undefined,
    travelDates: formData.get('travelDates') ?? '',
    travelers: formData.get('travelers') ?? '',
    message: formData.get('message') ?? '',
    source: formData.get('source') ?? 'Website form',
  })

  if (!parsed.success) {
    return { ok: false, errors: firstErrors(parsed.error) }
  }

  const enquiry: EnquiryInput = parsed.data

  if (process.env.RESEND_API_KEY && process.env.ADMIN_NOTIFY_EMAILS) {
    try {
      await sendEnquiryNotification(enquiry)
    } catch (err) {
      const reason = err instanceof Error ? err.message : 'Unknown error'
      console.error('[enquiry] notification failed:', reason)
    }
  } else {
    console.info('[enquiry] received:', {
      name: enquiry.name,
      email: enquiry.email,
      destination: enquiry.destination,
      packageSlug: enquiry.packageSlug,
      source: enquiry.source,
    })
  }

  return { ok: true }
}
