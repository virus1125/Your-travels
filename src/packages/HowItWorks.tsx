const steps = [
  {
    step: '01',
    title: 'Pick a Package',
    body: 'Filter by theme, destination, length and budget until two or three trips stand out. Every listing links to a full day-by-day itinerary.',
  },
  {
    step: '02',
    title: 'Send an Enquiry',
    body: 'Tell us your dates and group size. A trip planner replies within 24 hours with availability and a costed breakdown.',
  },
  {
    step: '03',
    title: 'Customise It',
    body: 'Swap hotels, add a rest day, upgrade to a private vehicle or extend the route. Nothing on this page is fixed.',
  },
  {
    step: '04',
    title: 'Confirm & Travel',
    body: 'Pay 25% to hold the departure, the balance a week before. Permits, tickets and the final kit list land in your inbox.',
  },
]

export default function HowItWorks() {
  return (
    <section className="py-24 bg-[#0b1110]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.2em] text-[#79b7dd] mb-3">The Process</p>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#fdf1e1] tracking-tight">
            How Booking Works
          </h2>
          <div className="mt-5 w-12 h-px bg-[#fdf1e1]/30 mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, i) => (
            <div key={item.step} className="relative">
              {i < steps.length - 1 && (
                <div
                  className="hidden lg:block absolute top-11 left-[calc(50%+2.5rem)] right-[-1.5rem] h-px bg-[#fdf1e1]/20"
                  aria-hidden="true"
                />
              )}
              <div className="relative bg-[#111917] border border-[#fdf1e1]/15 rounded-3xl p-6 h-full">
                <div className="w-12 h-12 rounded-full bg-[#fdf1e1] text-[#111411] font-display text-lg font-medium flex items-center justify-center mb-5">
                  {item.step}
                </div>
                <h3 className="font-display text-xl font-medium text-[#fdf1e1] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#fdf1e1]/70 leading-relaxed">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
