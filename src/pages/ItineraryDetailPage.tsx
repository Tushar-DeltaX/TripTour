import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Heart, Leaf } from 'lucide-react'
import { MONTHS, TOURS } from '../data/tours'
import { useApp } from '../context/AppContext'
import type { RouteState } from '../types/routes'

interface ItineraryDetailPageProps {
  slug: string
  onNavigate: (route: RouteState) => void
  onRequestTrip: (title: string) => void
}

export function ItineraryDetailPage({
  slug,
  onNavigate,
  onRequestTrip,
}: ItineraryDetailPageProps) {
  const { formatPrice, formatDistance, isWishlisted, toggleWishlist } = useApp()
  const [guests, setGuests] = useState(2)

  const tour = TOURS.find((t) => t.id === slug) ?? TOURS[0]
  const saved = isWishlisted(tour.id)
  const related = TOURS.filter(
    (t) => t.id !== tour.id && (t.category === tour.category || t.worldRegion === tour.worldRegion)
  ).slice(0, 3)

  return (
    <div className="bg-white pt-24 md:pt-28">
      {/* Top Breadcrumb Bar */}
      <div className="mx-auto flex max-w-[1320px] items-center justify-between px-6 py-5 md:px-12">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'destinations' })}
          className="inline-flex cursor-pointer items-center gap-2 text-[12.5px] font-medium text-[#6d6a65] transition-colors hover:text-[#141413]"
        >
          <ArrowLeft size={14} />
          <span>Back to Atlas</span>
        </button>

        <button
          type="button"
          onClick={() => toggleWishlist(tour.id)}
          className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[12px] font-medium transition-all ${
            saved
              ? 'border-[#141413] bg-[#141413] text-white'
              : 'border-[#e3ded7] bg-white text-[#141413] hover:border-[#141413]'
          }`}
        >
          <Heart size={14} fill={saved ? '#f4b8a4' : 'none'} />
          <span>{saved ? 'Saved to Shortlist' : 'Save Route'}</span>
        </button>
      </div>

      {/* Hero Photo & Headline */}
      <div className="mx-auto max-w-[1320px] px-6 md:px-12">
        <div className="overflow-hidden rounded-3xl bg-[#efeae3]">
          <div className="aspect-[16/9] max-h-[540px] w-full overflow-hidden">
            <img
              src={tour.image}
              alt={tour.title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-10 grid gap-12 pb-24 lg:grid-cols-12">
          {/* Main Narrative Column */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3 text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#9c9891]">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: tour.accent }}
              />
              <span>
                {tour.region}, {tour.country}
              </span>
              <span>·</span>
              <span>{tour.category}</span>
            </div>

            <h1 className="mt-4 font-serif text-[clamp(2.8rem,5.4vw,4.8rem)] leading-[1.01] tracking-[-0.026em] text-[#141413]">
              {tour.title}
            </h1>
            <p className="mt-5 max-w-[650px] text-[16.5px] leading-[1.7] text-[#5c5955]">
              {tour.summary}
            </p>

            {/* 12-Month Suitability Band */}
            <div className="mt-10 rounded-2xl border border-[#eae6e1] bg-[#fbf9f6] p-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#9c9891]">
                <span>Seasonal Suitability</span>
                <span className="text-[#141413]">{tour.weatherNote}</span>
              </div>
              <div className="grid grid-cols-6 gap-2 sm:grid-cols-12">
                {MONTHS.map((m, idx) => {
                  const ideal = tour.bestMonths.includes(idx)
                  return (
                    <div
                      key={m}
                      className={`rounded-xl py-2 text-center text-[11.5px] font-medium ${
                        ideal
                          ? 'bg-[#141413] text-white'
                          : 'bg-white text-[#b8b3ab]'
                      }`}
                    >
                      {m}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Day-by-Day Route Timeline */}
            <div className="mt-14">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#9c9891]">
                Suggested Day-by-Day Plan
              </p>
              <div className="mt-7 space-y-8 border-l border-[#eae6e1] pl-7">
                {tour.highlights.map((h) => (
                  <div key={h.day} className="relative">
                    <span
                      className="absolute -left-[34px] top-1.5 h-3 w-3 rounded-full border-2 border-white"
                      style={{ backgroundColor: tour.accent }}
                    />
                    <div className="flex flex-wrap items-center gap-3 text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#9c9891]">
                      <span>{h.day}</span>
                      {h.distanceKm > 0 && (
                        <>
                          <span>·</span>
                          <span>{formatDistance(h.distanceKm)} gentle route</span>
                        </>
                      )}
                    </div>
                    <h2 className="mt-1.5 font-serif text-[30px] leading-snug text-[#141413]">
                      {h.title}
                    </h2>
                    <p className="mt-2 max-w-[620px] text-[15px] leading-[1.72] text-[#5c5955]">
                      {h.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Inclusions & Packing */}
            <div className="mt-14 grid gap-8 border-t border-[#eae6e1] pt-10 md:grid-cols-2">
              <div>
                <h3 className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#9c9891]">
                  Included in Every Stay
                </h3>
                <ul className="mt-4 space-y-3 text-[14.5px] text-[#3f3d39]">
                  {tour.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <Check
                        size={15}
                        className="mt-0.5 shrink-0 text-[#6d8320]"
                      />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#9c9891]">
                  Suggested Packing Notes
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {tour.packingNotes.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#e3ded7] bg-[#fbf9f6] px-4 py-2 text-[13px] text-[#3f3d39]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <p className="mt-5 flex items-center gap-2 text-[13px] text-[#4c5e19]">
                  <Leaf size={14} />
                  <span>
                    Balanced footprint: <strong>{tour.triptourCo2Kg} kg</strong> CO₂
                    vs. {tour.flightCo2Kg} kg typical fly-drive.
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Sticky Booking Summary Card */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-3xl border border-[#eae6e1] bg-[#fbf9f6] p-7">
              <div className="flex items-baseline justify-between border-b border-[#eae6e1] pb-5">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.14em] text-[#9c9891]">
                    From per guest
                  </div>
                  <div className="mt-1 font-serif text-[38px] leading-none text-[#141413]">
                    {formatPrice(tour.priceUsd)}
                  </div>
                </div>
                <span className="rounded-full bg-white px-3 py-1 text-[11.5px] text-[#6d6a65]">
                  {tour.durationLabel}
                </span>
              </div>

              <div className="mt-5 space-y-3 text-[13.5px]">
                <div className="flex justify-between">
                  <span className="text-[#787570]">Group size</span>
                  <span className="text-[#141413]">{tour.groupSize}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#787570]">Pace</span>
                  <span className="text-[#141413]">{tour.pace}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#787570]">Total route</span>
                  <span className="text-[#141413]">
                    {formatDistance(tour.distanceKm)}
                  </span>
                </div>
                <div className="pt-2">
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.12em] text-[#9c9891]">
                    Estimate for travelers
                  </label>
                  <div className="flex gap-1.5">
                    {[1, 2, 4, 6].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setGuests(n)}
                        className={`flex-1 cursor-pointer rounded-full py-2 text-[12.5px] font-medium transition-colors ${
                          guests === n
                            ? 'bg-[#141413] text-white'
                            : 'border border-[#e3ded7] bg-white text-[#141413]'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#eae6e1] pt-4 text-[14px]">
                <span className="text-[#6d6a65]">Estimated total</span>
                <strong className="font-serif text-[26px] font-normal text-[#141413]">
                  {formatPrice(tour.priceUsd * guests)}
                </strong>
              </div>

              <button
                type="button"
                onClick={() => onRequestTrip(tour.title)}
                className="group mt-6 flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#141413] px-6 py-3.5 text-[11.5px] font-medium uppercase tracking-[0.14em] text-white hover:bg-[#2c2b29]"
              >
                <span>Request This Plan</span>
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
              <p className="mt-3 text-center text-[11.5px] text-[#9c9891]">
                No deposit required · Complimentary itinerary tailoring
              </p>
            </div>
          </aside>
        </div>
      </div>

      {/* Related Suggested Tours */}
      <section className="border-t border-[#eae6e1] bg-[#fdf6f2] py-20">
        <div className="mx-auto max-w-[1320px] px-6 md:px-12">
          <h2 className="font-serif text-[36px] text-[#141413]">
            More quiet paths you might love
          </h2>
          <div className="mt-9 grid gap-8 md:grid-cols-3">
            {related.map((r) => (
              <article
                key={r.id}
                onClick={() => onNavigate({ page: 'itinerary', slug: r.id })}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#efeae3]">
                  <img
                    src={r.image}
                    alt={r.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                </div>
                <div className="mt-3 text-[12px] text-[#787570]">
                  {r.region}, {r.country} · {r.seasonLabel}
                </div>
                <h3 className="mt-1 font-serif text-[26px] leading-tight text-[#141413]">
                  {r.title}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
