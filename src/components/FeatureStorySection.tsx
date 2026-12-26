import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { RAIL_STOPS, SLOW_RAIL_HERO_IMAGE } from '../data/trips'

interface FeatureStorySectionProps {
  onPlanRail: () => void
}

export function FeatureStorySection({ onPlanRail }: FeatureStorySectionProps) {
  const [selectedId, setSelectedId] = useState(RAIL_STOPS[0].id)
  const activeStop =
    RAIL_STOPS.find((stop) => stop.id === selectedId) ?? RAIL_STOPS[0]

  return (
    <section
      className="relative overflow-hidden border-t border-[#eae6e1] bg-[#fdf6f2] py-24 md:py-32"
      aria-label="Slow Rail Feature Story"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-12">
        {/* Heading */}
        <div className="mx-auto max-w-[760px] text-center">
          <p className="mb-4 text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#9c9891]">
            Seasonal Dispatch · Slow Rail
          </p>
          <h2 className="font-serif text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.03] tracking-[-0.025em] text-[#141413]">
            Across alpine passes{' '}
            <span className="text-[#7c7974]">at the speed of</span>{' '}
            daylight.
          </h2>
          <p className="mx-auto mt-5 max-w-[520px] text-[15px] leading-[1.68] text-[#6d6a65]">
            Our flagship nine-day passage connects St. Moritz to the warm
            vineyards of Valtellina aboard vintage panoramic carriages — no
            airports, no rush, only shifting sky and pasture.
          </p>
        </div>

        {/* Wide Editorial Frame */}
        <div className="mt-14 overflow-hidden rounded-3xl bg-[#ebe4dc] shadow-[0_24px_70px_rgba(20,20,19,0.06)]">
          <div className="aspect-[16/9] w-full overflow-hidden">
            <img
              src={SLOW_RAIL_HERO_IMAGE}
              alt="Vintage green and cream alpine mountain train curving across a sunlit wildflower meadow valley at pastel sunset"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Interactive Route Stop Selector */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Stop Selector List */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-7">
            {RAIL_STOPS.map((stop) => {
              const active = stop.id === selectedId
              return (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => setSelectedId(stop.id)}
                  className={`cursor-pointer rounded-2xl border p-5 text-left transition-all duration-200 ${
                    active
                      ? 'border-[#141413] bg-white shadow-[0_10px_28px_rgba(20,20,19,0.06)]'
                      : 'border-[#e7dfd8] bg-white/55 hover:border-[#c9bfb5] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-medium tracking-[0.08em] text-[#9c9891]">
                    <span>{stop.code}</span>
                    <span>{stop.elevation}</span>
                  </div>
                  <div className="mt-3 font-serif text-[25px] leading-tight text-[#141413]">
                    {stop.name}
                  </div>
                  <div className="mt-1.5 text-[12px] text-[#787570]">
                    {stop.duration}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Active Stop Detail Card */}
          <div className="rounded-2xl border border-[#e7dfd8] bg-white p-7 lg:col-span-5">
            <div className="flex items-center justify-between text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#9c9891]">
              <span>Stop {activeStop.code}</span>
              <span>{activeStop.elevation} · {activeStop.duration}</span>
            </div>
            <h3 className="mt-3 font-serif text-[32px] leading-[1.08] text-[#141413]">
              {activeStop.name}
            </h3>
            <p className="mt-2 font-serif text-[19px] italic leading-[1.4] text-[#6d6a65]">
              {activeStop.highlight}
            </p>
            <p className="mt-4 text-[14px] leading-[1.7] text-[#5c5955]">
              {activeStop.note}
            </p>
            <button
              type="button"
              onClick={onPlanRail}
              className="group mt-6 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#141413] px-5 py-2.5 text-[11.5px] font-medium uppercase tracking-[0.12em] text-white transition-all hover:bg-[#2c2b29]"
            >
              <span>Reserve Rail Seat</span>
              <ArrowRight
                size={13}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
