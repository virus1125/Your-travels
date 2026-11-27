import SiteImage from '@/src/components/SiteImage'

const chapters = [
  {
    year: '2016',
    title: 'One borrowed Bolero',
    text: 'We started with a single hired vehicle and a Manali–Leh run for six friends who could not find an operator willing to build the itinerary around acclimatisation rather than around the schedule. That trip took eleven days instead of the usual seven. Nobody got sick.',
  },
  {
    year: '2019',
    title: 'Beyond the Himalaya',
    text: 'Ranthambore, Varanasi and the Andamans came next, on the same principle — go often enough to know the place properly, then write the itinerary from what you actually found rather than from a brochure.',
  },
  {
    year: '2021',
    title: 'The quiet years',
    text: 'When travel stopped, we spent the time paying our guides and drivers, and rewriting every itinerary against what the roads and permits had become. We came back with fewer trips and better ones.',
  },
  {
    year: 'Today',
    title: 'Eight destinations, one standard',
    text: 'Around a thousand travellers a year across the Himalaya, Uttarakhand, Rajasthan, Uttar Pradesh and the islands. Small groups, the same drivers year after year, and an honest answer when a plan will not work.',
  },
]

export default function OurStory() {
  return (
    <section className="py-20 sm:py-24 bg-[#0b1110]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-24">
            <p className="text-xs uppercase tracking-[0.2em] text-[#79b7dd] mb-3">Our Story</p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#fdf1e1] leading-[1.02] tracking-tight">
              It began because nobody would build the trip the way it needed building.
            </h2>
            <p className="mt-5 text-sm text-[#fdf1e1]/70 leading-relaxed">
              Most Ladakh itineraries on sale in 2016 climbed 3,000 metres in a day because it made
              the brochure look efficient. We thought that was a bad reason to make people ill, so
              we built one that did not — and then kept going.
            </p>

            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mt-8 border border-[#fdf1e1]/15">
              <SiteImage
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80"
                alt="A mountain road climbing towards a Himalayan pass"
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <ol className="relative space-y-10">
            {chapters.map((chapter, i) => (
              <li key={chapter.year} className="relative pl-8">
                {i < chapters.length - 1 && (
                  <span
                    className="absolute left-[5px] top-5 bottom-[-40px] w-px bg-[#fdf1e1]/15"
                    aria-hidden="true"
                  />
                )}
                <span className="absolute left-0 top-1.5 w-2.5 h-2.5 rounded-full bg-[#fdf1e1]" />

                <p className="text-xs font-semibold text-[#79b7dd] uppercase tracking-[0.18em]">
                  {chapter.year}
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium text-[#fdf1e1] tracking-tight">
                  {chapter.title}
                </h3>
                <p className="mt-2 text-sm text-[#fdf1e1]/70 leading-relaxed">{chapter.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
