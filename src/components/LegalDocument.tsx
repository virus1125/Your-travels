import Link from 'next/link'
import { Mail, Phone } from 'lucide-react'

export type LegalBlock = string | { list: string[] }

export type LegalSection = {
  id: string
  title: string
  body: LegalBlock[]
}

export default function LegalDocument({
  eyebrow,
  title,
  intro,
  updated,
  sections,
}: {
  eyebrow: string
  title: string
  intro: string
  updated: string
  sections: LegalSection[]
}) {
  return (
    <main className="pt-16 bg-[#0b1110]">
      {/* Hero */}
      <section className="bg-[#111917] border-b border-[#fdf1e1]/10 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-[#fdf1e1]/60 mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#fdf1e1] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#fdf1e1]">{title}</span>
          </nav>

          <p className="text-xs uppercase tracking-[0.2em] text-[#79b7dd] mb-2">{eyebrow}</p>
          <h1 className="font-display text-4xl sm:text-6xl font-medium text-[#fdf1e1] max-w-3xl leading-[0.98] tracking-tight">
            {title}
          </h1>
          <p className="mt-4 text-[#fdf1e1]/75 text-sm sm:text-base max-w-2xl leading-relaxed">
            {intro}
          </p>
          <p className="mt-6 text-xs text-[#fdf1e1]/45">Last updated {updated}</p>
        </div>
      </section>

      {/* Contents + body */}
      <section className="py-14 sm:py-20 bg-[#0b1110]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[16rem_1fr] gap-10 lg:gap-14">
          <nav aria-label="Contents" className="lg:sticky lg:top-24 lg:self-start">
            <p className="text-xs font-semibold text-[#79b7dd] uppercase tracking-[0.18em] mb-3">
              Contents
            </p>
            <ol className="space-y-2">
              {sections.map((section, i) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="flex gap-2 text-sm text-[#fdf1e1]/65 hover:text-[#fdf1e1] transition-colors leading-snug"
                  >
                    <span className="text-[#fdf1e1]/30 tabular-nums flex-shrink-0">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="min-w-0 max-w-3xl">
            {sections.map((section, i) => (
              <article key={section.id} id={section.id} className="scroll-mt-24 mb-12 last:mb-0">
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#fdf1e1] tracking-tight mb-4">
                  <span className="text-[#79b7dd] tabular-nums mr-2.5 text-lg">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {section.title}
                </h2>

                <div className="space-y-4">
                  {section.body.map((block, j) =>
                    typeof block === 'string' ? (
                      <p key={j} className="text-sm text-[#fdf1e1]/75 leading-relaxed">
                        {block}
                      </p>
                    ) : (
                      <ul key={j} className="space-y-2">
                        {block.list.map((item) => (
                          <li
                            key={item}
                            className="flex gap-3 text-sm text-[#fdf1e1]/75 leading-relaxed"
                          >
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#79b7dd] flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )
                  )}
                </div>
              </article>
            ))}

            <div className="mt-14 border border-[#fdf1e1]/45 rounded-3xl p-6 bg-[#fdf1e1] text-[#111411]">
              <h2 className="font-display text-xl font-medium text-[#111411] mb-1">
                Questions about this document?
              </h2>
              <p className="text-sm text-[#111411]/75 leading-relaxed">
                Write to us and we will come back within three working days.
              </p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                <a
                  href="mailto:hello@example.com"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#111411] hover:underline"
                >
                  <Mail className="w-4 h-4 text-[#111411]/60" />
                  hello@example.com
                </a>
                <a
                  href="tel:+919876543210"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#111411] hover:underline"
                >
                  <Phone className="w-4 h-4 text-[#111411]/60" />
                  +91 98765 43210
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
