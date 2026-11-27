import { EnquiryFormFields } from '@/src/components/PopUpEnquiryForm'
import type { EnquirySource } from '@/src/lib/validation/enquiry'
import { listDestinations } from '@/src/lib/queries/destinations'

/**
 * The #contact section. A package detail page passes its own slug through so
 * the enquiry records which trip prompted it.
 */
export default async function EnquiryForm({
  source = 'Website form',
  packageSlug,
}: {
  source?: EnquirySource
  packageSlug?: string
} = {}) {
  const destinations = (await listDestinations()).map((d) => d.name)

  return (
    <section
      id="contact"
      className="py-14 sm:py-24 bg-[#111917] border-t border-[#fdf1e1]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          {/* Left — Info */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#79b7dd] mb-2.5 sm:mb-3">
              Get in Touch
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#fdf1e1] tracking-tight mb-4">
              Plan Your Dream Trip
            </h2>
            <div className="w-12 h-px bg-[#fdf1e1]/30 mb-5 sm:mb-6" />
            <p className="text-sm sm:text-base text-[#fdf1e1]/70 leading-relaxed mb-8 sm:mb-10">
              Fill in the enquiry form and our travel experts will get back to you within 24 hours
              with a personalised itinerary and quote tailored to your preferences.
            </p>

            {/* Contact details */}
            <div className="space-y-5">
              {[
                {
                  icon: (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.8}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  ),
                  label: 'Phone',
                  value: '+91 98765 43210',
                },
                {
                  icon: (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.8}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  ),
                  label: 'Email',
                  value: 'info@example.com',
                },
                {
                  icon: (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.8}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  ),
                  label: 'Address',
                  value: '14, Expedition Lane, New Delhi — 110001',
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full border border-[#fdf1e1]/20 flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-5 h-5 text-[#79b7dd]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      {item.icon}
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-[#fdf1e1]/45 uppercase tracking-wide">
                      {item.label}
                    </p>
                    <p className="text-sm font-medium text-[#fdf1e1]">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Cream Form Card */}
          <div className="bg-[#fdf1e1] text-[#111411] rounded-3xl shadow-[0_18px_52px_rgba(2,47,64,0.2)] border border-[#fdf1e1]/45 p-5 sm:p-8">
            <EnquiryFormFields
              idPrefix="enquiry-section"
              source={source}
              packageSlug={packageSlug}
              destinations={destinations}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
