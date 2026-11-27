'use client'

import { useState } from 'react'
import type { ActivityCategory, Destination } from '@/src/data/destinations'
import { activityCategories } from '@/src/data/destinations'
import SiteImage from '@/src/components/SiteImage'

export default function ThingsToDo({ dest }: { dest: Destination }) {
  const [activeTab, setActiveTab] = useState<ActivityCategory | 'All'>('All')

  const visible =
    activeTab === 'All'
      ? dest.thingsToDo
      : dest.thingsToDo.filter((t) => t.category === activeTab)

  return (
    <section className="py-24 bg-[#0b1110]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[#79b7dd] mb-3">Experiences</p>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#fdf1e1] tracking-tight">
            Things to Do in {dest.name}
          </h2>
          <div className="mt-5 w-12 h-px bg-[#fdf1e1]/30 mx-auto" />
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {(['All', ...activityCategories] as const).map((cat) => {
            const count =
              cat === 'All'
                ? dest.thingsToDo.length
                : dest.thingsToDo.filter((t) => t.category === cat).length
            if (count === 0) return null
            const isActive = activeTab === cat
            return (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                aria-pressed={isActive}
                className={`text-sm font-medium px-5 py-2.5 rounded-full border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#fdf1e1] text-[#111411] border-[#fdf1e1]'
                    : 'bg-[#111917] text-[#fdf1e1]/85 border-[#fdf1e1]/15 hover:border-[#fdf1e1]/50'
                }`}
              >
                {cat === 'All' ? 'Everything' : cat}
                <span className={isActive ? 'text-[#111411]/60 ml-1.5' : 'text-[#fdf1e1]/45 ml-1.5'}>
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((item) => (
            <article
              key={item.title}
              className="group bg-[#fdf1e1] text-[#111411] border border-[#fdf1e1]/45 rounded-3xl overflow-hidden shadow-[0_18px_52px_rgba(2,47,64,0.16)]"
            >
              <div className="relative h-48 overflow-hidden">
                <SiteImage
                  src={item.image}
                  alt={item.title}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-[#111411] text-[#fdf1e1] text-[11px] font-bold px-3 py-1 rounded-full shadow">
                  {item.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-medium text-[#111411] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#111411]/75 leading-relaxed">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
