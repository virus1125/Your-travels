'use client'

import { useActionState, useCallback, useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { submitEnquiry } from '@/src/server/actions/leads'
import {
  HONEYPOT_FIELD,
  initialEnquiryState,
  type EnquirySource,
} from '@/src/lib/validation/enquiry'

type FormState = {
  name: string
  email: string
  phone: string
  destination: string
  travelDates: string
  travelers: string
  message: string
}

const initialState: FormState = {
  name: '',
  email: '',
  phone: '',
  destination: '',
  travelDates: '',
  travelers: '',
  message: '',
}

const travellerOptions = ['1', '2', '3–5', '6–10', '10+']

const inputClass =
  'w-full border border-[#111411]/15 bg-white/80 rounded-xl px-3.5 py-2.5 text-base sm:text-sm text-[#111411] placeholder-[#111411]/40 focus:outline-none focus:border-[#111411] transition-colors'
const labelClass =
  'block text-[11px] font-medium text-[#111411]/70 mb-1 uppercase tracking-wide'
const errorClass = 'mt-1 text-[11px] text-red-700'

let enquirySent = false

function markEnquirySent() {
  enquirySent = true
}

export type EnquiryContext = { source?: EnquirySource; packageSlug?: string }

let openHandler: ((context: EnquiryContext) => void) | null = null

export function openEnquiryPopup(context: EnquiryContext = {}) {
  openHandler?.(context)
}

export function EnquiryFormFields({
  idPrefix = 'enquiry',
  onSubmitted,
  source = 'Website form',
  packageSlug,
  destinations = [],
}: {
  idPrefix?: string
  onSubmitted?: () => void
  source?: EnquirySource
  packageSlug?: string
  destinations?: string[]
}) {
  const destinationOptions = [...destinations, 'Other / Custom']

  const [state, formAction, pending] = useActionState(submitEnquiry, initialEnquiryState)
  const [form, setForm] = useState<FormState>(initialState)
  const [submitted, setSubmitted] = useState(false)

  const announced = useRef(false)
  useEffect(() => {
    if (!state.ok || announced.current) return
    announced.current = true
    setSubmitted(true)
    markEnquirySent()
    onSubmitted?.()
  }, [state.ok, onSubmitted])

  const id = (field: string) => `${idPrefix}-${field}`

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-12 gap-4">
        <div className="w-16 h-16 rounded-full bg-[#111411] flex items-center justify-center">
          <svg
            className="w-8 h-8 text-[#fdf1e1]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="font-display text-2xl font-medium text-[#111411]">Enquiry Received!</h3>
        <p className="text-sm text-[#111411]/70 max-w-xs">
          Thank you, {form.name || 'traveller'}! Our team will reach out within 24 hours with your
          personalised itinerary.
        </p>
        <button
          onClick={() => {
            announced.current = false
            setSubmitted(false)
            setForm(initialState)
          }}
          className="mt-2 text-sm font-semibold text-[#111411] underline underline-offset-4 cursor-pointer"
        >
          Submit another enquiry
        </button>
      </div>
    )
  }

  return (
    <form action={formAction} className="space-y-3.5">
      <input type="hidden" name="source" value={source} />
      <input
        type="hidden"
        name="startedAt"
        ref={(el) => {
          if (el && !el.value) el.value = String(Date.now())
        }}
      />

      <div aria-hidden="true" className="absolute left-[-9999px] w-px h-px overflow-hidden">
        <label htmlFor={id('company')}>Company (leave this blank)</label>
        <input
          id={id('company')}
          name={HONEYPOT_FIELD}
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      {packageSlug && <input type="hidden" name="packageSlug" value={packageSlug} />}

      {state.formError && (
        <p className="text-xs text-red-700 bg-red-100/80 border border-red-200 rounded-xl px-3 py-2">
          {state.formError}
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor={id('name')} className={labelClass}>
            Full Name <span className="text-[#111411]/50">*</span>
          </label>
          <input
            id={id('name')}
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Raj Kumar"
            className={inputClass}
          />
          {state.errors?.name && <p className={errorClass}>{state.errors.name}</p>}
        </div>
        <div>
          <label htmlFor={id('phone')} className={labelClass}>
            Phone <span className="text-[#111411]/50">*</span>
          </label>
          <input
            id={id('phone')}
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className={inputClass}
          />
          {state.errors?.phone && <p className={errorClass}>{state.errors.phone}</p>}
        </div>
      </div>

      <div>
        <label htmlFor={id('email')} className={labelClass}>
          Email Address <span className="text-[#111411]/50">*</span>
        </label>
        <input
          id={id('email')}
          name="email"
          type="email"
          required
          value={form.email}
          onChange={handleChange}
          placeholder="you@email.com"
          className={inputClass}
        />
        {state.errors?.email && <p className={errorClass}>{state.errors.email}</p>}
      </div>

      <div>
        <label htmlFor={id('destination')} className={labelClass}>
          Destination of Interest
        </label>
        <select
          id={id('destination')}
          name="destination"
          value={form.destination}
          onChange={handleChange}
          className={inputClass}
        >
          <option value="">Select a destination</option>
          {destinationOptions.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor={id('travelDates')} className={labelClass}>
            Preferred Travel Date
          </label>
          <input
            id={id('travelDates')}
            name="travelDates"
            type="date"
            min={new Date().toISOString().split('T')[0]}
            value={form.travelDates}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={id('travelers')} className={labelClass}>
            No. of Travellers
          </label>
          <select
            id={id('travelers')}
            name="travelers"
            value={form.travelers}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">Select</option>
            {travellerOptions.map((n) => (
              <option key={n} value={n}>
                {n} {n === '1' ? 'person' : 'people'}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={id('message')} className={labelClass}>
          Additional Requirements
        </label>
        <textarea
          id={id('message')}
          name="message"
          rows={3}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us about your trip expectations, special requirements, or any questions..."
          className={`${inputClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full bg-[#111411] text-[#fdf1e1] text-sm font-semibold py-3 rounded-full hover:bg-[#232a28] transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
      >
        {pending ? 'Sending Enquiry…' : 'Send Enquiry'}
      </button>
    </form>
  )
}

const INITIAL_POPUP_DELAY_MS = 60_000
const REPEAT_POPUP_DELAY_MS = 20_000

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export default function PopUpEnquiryForm({
  destinations = [],
}: {
  destinations?: string[]
}) {
  const pathname = usePathname()

  const [open, setOpen] = useState(false)
  const [visible, setVisible] = useState(false)
  const [context, setContext] = useState<EnquiryContext>({})

  const dialogRef = useRef<HTMLDivElement>(null)
  const elapsed = useRef(false)
  const contactInView = useRef(false)
  const openRef = useRef(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const maybeOpen = useCallback(() => {
    if (openRef.current) return
    if (!elapsed.current || contactInView.current || enquirySent) return

    openRef.current = true
    setOpen(true)
  }, [])

  const scheduleOpen = useCallback(
    (delayMs: number) => {
      if (timerRef.current) clearTimeout(timerRef.current)
      elapsed.current = false
      timerRef.current = setTimeout(() => {
        elapsed.current = true
        maybeOpen()
      }, delayMs)
    },
    [maybeOpen]
  )

  const close = useCallback(() => {
    setVisible(false)
    setTimeout(() => {
      openRef.current = false
      setOpen(false)
      if (!enquirySent) {
        scheduleOpen(REPEAT_POPUP_DELAY_MS)
      }
    }, 200)
  }, [scheduleOpen])

  useEffect(() => {
    scheduleOpen(INITIAL_POPUP_DELAY_MS)
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [scheduleOpen])

  useEffect(() => {
    openHandler = (next) => {
      if (timerRef.current) clearTimeout(timerRef.current)
      openRef.current = true
      setContext(next)
      setOpen(true)
    }
    return () => {
      openHandler = null
    }
  }, [])

  useEffect(() => {
    const section = document.getElementById('contact')
    if (!section) {
      contactInView.current = false
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        contactInView.current = entry.isIntersecting
        if (!entry.isIntersecting) maybeOpen()
      },
      { threshold: 0 }
    )
    observer.observe(section)

    return () => {
      observer.disconnect()
      contactInView.current = false
    }
  }, [pathname, maybeOpen])

  useEffect(() => {
    if (!open) return
    const frame = requestAnimationFrame(() => setVisible(true))
    return () => cancelAnimationFrame(frame)
  }, [open])

  useEffect(() => {
    if (!open) return

    const previouslyFocused = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    dialogRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus()

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        close()
        return
      }
      if (e.key !== 'Tab' || !dialogRef.current) return

      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus()
    }
  }, [open, close])

  if (!open) return null

  return (
    <div
      className={`fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 transition-opacity duration-200 motion-reduce:transition-none ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={close}
    >
      <div className="absolute inset-0 bg-[#0b1110]/75 backdrop-blur-sm" aria-hidden="true" />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-modal-title"
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-lg max-h-[88dvh] overflow-y-auto bg-[#fdf1e1] text-[#111411] border border-[#fdf1e1]/50 rounded-3xl shadow-[0_24px_64px_rgba(0,0,0,0.45)] transition-all duration-200 motion-reduce:transition-none ${
          visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        <button
          onClick={close}
          aria-label="Close enquiry form"
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full text-[#111411]/60 flex items-center justify-center hover:text-[#111411] hover:bg-[#111411]/10 transition-colors cursor-pointer"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <div className="p-6 sm:p-7">
          <div className="mb-5 pr-8">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#111411]/55 mb-1">
              Get in Touch
            </p>
            <h2
              id="enquiry-modal-title"
              className="font-display text-2xl sm:text-3xl font-medium text-[#111411]"
            >
              Plan Your Dream Trip
            </h2>
            <div className="mt-2.5 w-10 h-px bg-[#111411]/25" />
            <p className="mt-2.5 text-xs sm:text-sm text-[#111411]/70 leading-relaxed">
              Tell us where you want to go and our travel experts will come back within 24 hours
              with a personalised itinerary and quote.
            </p>
          </div>

          <EnquiryFormFields
            idPrefix="enquiry-modal"
            source={context.source ?? 'Pop-up form'}
            packageSlug={context.packageSlug}
            destinations={destinations}
          />
        </div>
      </div>
    </div>
  )
}
