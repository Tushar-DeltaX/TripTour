import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import {
  CATEGORIES,
  JOURNEYS,
  type Journey,
  type JourneyCategory,
} from '../data/trips'

interface JourneysSectionProps {
  onSelectJourney: (journey: Journey) => void
}

export function JourneysSection({ onSelectJourney }: JourneysSectionProps) {
  const [activeCategory, setActiveCategory] = useState<JourneyCategory>('All')

  const filtered =
    activeCategory === 'All'
      ? JOURNEYS
      : JOURNEYS.filter((j) => j.category === activeCategory)

  return (
    <section
      id="journeys"
      className="relative border-t border-[#eae6e1] bg-[#fbf9f6] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-12">
        {/* Header Row */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[600px]">
            <p className="mb-4 text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#9c9891]">
              Signature Collection
            </p>
            <h2 className="font-serif text-[clamp(2.5rem,5vw,4.3rem)] leading-[1.03] tracking-[-0.025em] text-[#141413]">
              Journeys{' '}
              <span className="text-[#7c7974]">composed for</span>{' '}
              stillness.
            </h2>
          </div>

          {/* Filter Pills */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter journeys by style"
          >
            {CATEGORIES.map((category) => {
              const isActive = category === activeCategory
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-[12.5px] font-medium tracking-[0.005em] transition-all duration-200 ${
                    isActive
                      ? 'bg-[#141413] text-white'
                      : 'border border-[#e3ded7] bg-white/80 text-[#6d6a65] hover:border-[#141413]/30 hover:text-[#141413]'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        {/* Editorial 3-Column Grid */}
        <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((journey) => (
            <article
              key={journey.id}
              onClick={() => onSelectJourney(journey)}
              className="group flex cursor-pointer flex-col"
            >
              {/* Photo Frame */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#efeae3]">
                <img
                  src={journey.image}
                  alt={`${journey.title} in ${journey.region}, ${journey.country}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                />
                {/* Subtle sunlit top sheen */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/18 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40" />

                {/* Floating season pill */}
                <span className="absolute left-4 top-4 rounded-full bg-white/88 px-3 py-1 text-[11px] font-medium tracking-[0.03em] text-[#141413] backdrop-blur-sm">
                  {journey.season}
                </span>

                {/* Subtle accent dot */}
                <span
                  className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/92 text-[#141413] opacity-90 shadow-sm backdrop-blur transition-all duration-300 group-hover:scale-105 group-hover:bg-[#141413] group-hover:text-white"
                  aria-hidden="true"
                >
                  <ArrowUpRight size={15} strokeWidth={1.75} />
                </span>
              </div>

              {/* Meta Eyebrow */}
              <div className="mt-5 flex items-center justify-between gap-3 text-[12px] text-[#787570]">
                <span className="flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: journey.accent }}
                  />
                  {journey.region}, {journey.country}
                </span>
                <span>{journey.duration}</span>
              </div>

              {/* Serif Title */}
              <h3 className="mt-2 font-serif text-[29px] leading-[1.12] tracking-[-0.015em] text-[#141413] transition-colors group-hover:text-[#57544f]">
                {journey.title}
              </h3>

              {/* Concise Summary */}
              <p className="mt-2.5 flex-1 text-[14px] leading-[1.62] text-[#6d6a65]">
                {journey.summary}
              </p>

              {/* Bottom Divider & Price */}
              <div className="mt-5 flex items-center justify-between border-t border-[#e8e3dc] pt-4">
                <span className="text-[13px] text-[#787570]">
                  From{' '}
                  <strong className="font-medium text-[#141413]">
                    {journey.price}
                  </strong>{' '}
                  per guest
                </span>
                <span className="text-[12px] font-medium text-[#141413] underline-offset-4 transition-all group-hover:underline">
                  View itinerary
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
