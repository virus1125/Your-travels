import { testimonials, testimonialStats } from '@/src/data/testimonials'

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          className="w-4 h-4 text-[#fdf1e1] fill-[#fdf1e1]"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-14 sm:py-24 bg-[#111917] border-y border-[#fdf1e1]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-xs uppercase tracking-[0.2em] text-[#79b7dd] mb-2.5 sm:mb-3">
            What Travellers Say
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#fdf1e1] tracking-tight">
            Stories from Our Explorers
          </h2>
          <div className="mt-4 sm:mt-5 w-12 h-px bg-[#fdf1e1]/30 mx-auto" />
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-4 mb-10 sm:mb-14 max-w-2xl mx-auto text-center">
          {testimonialStats.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#0b1110]/70 border border-[#fdf1e1]/15 rounded-2xl sm:rounded-3xl py-4 px-2 sm:py-6 sm:px-4"
            >
              <p className="font-display text-2xl sm:text-4xl font-medium text-[#fdf1e1]">
                {stat.value}
              </p>
              <p className="text-[11px] sm:text-xs text-[#fdf1e1]/60 mt-1 sm:mt-1.5 leading-tight">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Testimonial grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="relative overflow-hidden rounded-3xl border border-[#fdf1e1]/15 min-h-72 flex flex-col justify-end group"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url('${t.image}')` }}
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0b1110]/95 via-[#0b1110]/70 to-[#0b1110]/40"
                aria-hidden="true"
              />

              <div className="relative z-10 p-6 flex flex-col gap-3">
                <svg
                  className="w-7 h-7 text-[#fdf1e1]/35"
                  fill="currentColor"
                  viewBox="0 0 32 32"
                  aria-hidden="true"
                >
                  <path d="M10 8C6.686 8 4 10.686 4 14v10h10V14H7.999C8 11.791 9.791 10 12 10V8h-2zm14 0c-3.314 0-6 2.686-6 6v10h10V14h-6.001C22 11.791 23.791 10 26 10V8h-2z" />
                </svg>

                <p className="text-sm text-[#fdf1e1]/90 leading-relaxed">
                  &ldquo;{t.text}&rdquo;
                </p>

                <div>
                  <StarRating count={t.rating} />
                  <p className="text-xs text-[#79b7dd] mt-1.5">{t.trip}</p>
                </div>

                <div className="flex items-center gap-3 pt-2.5 border-t border-[#fdf1e1]/15">
                  <div className="w-9 h-9 rounded-full bg-[#fdf1e1] text-[#111411] text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#fdf1e1]">{t.name}</p>
                    <p className="text-xs text-[#fdf1e1]/55">{t.location}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
