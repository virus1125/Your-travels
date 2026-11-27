import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import PopUpEnquiryForm from '@/src/components/PopUpEnquiryForm'
import { listDestinations } from '@/src/lib/queries/destinations'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Your Travels — Travel & Trip Planner',
  description:
    'Handcrafted travel packages to Ladakh, Manali, Spiti Valley, Kedarnath, and more. Plan your perfect Indian expedition with Your Travels.',
}

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const destinationNames = (await listDestinations()).map((d) => d.name)

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0b1110] text-[#fdf1e1]">
        {children}
        {/* Timed enquiry pop-up — appears 60s after arrival, repeats 20s after closing */}
        <PopUpEnquiryForm destinations={destinationNames} />
      </body>
    </html>
  )
}
