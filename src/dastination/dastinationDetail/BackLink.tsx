import Link from 'next/link'

export default function BackLink() {
  return (
    <div className="bg-[#0b1110]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          href="/destination"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#fdf1e1]/70 hover:text-[#fdf1e1] transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to All Destinations
        </Link>
      </div>
    </div>
  )
}
