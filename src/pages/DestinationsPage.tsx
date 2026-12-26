import { useMemo, useState } from 'react'
import { Check, GitCompareArrows, Heart, Search, X } from 'lucide-react'
import { TerraAtlasHero } from '../components/TerraAtlasHero'
import {
  MONTHS,
  TOUR_CATEGORIES,
  TOURS,
  WORLD_REGIONS,
  type TourCategory,
  type TourPlan,
  type WorldRegion,
} from '../data/tours'
import { useApp } from '../context/AppContext'
import type { RouteState } from '../types/routes'

interface DestinationsPageProps {
  onNavigate: (route: RouteState) => void
}

type SortKey = 'featured' | 'price-asc' | 'duration-asc'

export function DestinationsPage({ onNavigate }: DestinationsPageProps) {
  const { formatPrice, formatDistance, isWishlisted, toggleWishlist } = useApp()
  const [region, setRegion] = useState<WorldRegion>('All')
  const [category, setCategory] = useState<TourCategory>('All')
  const [month, setMonth] = useState<number | null>(null)
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<SortKey>('featured')
  const [compareIds, setCompareIds] = useState<string[]>([])
  const [compareOpen, setCompareOpen] = useState(false)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = TOURS.filter((t) => {
      if (region !== 'All' && t.worldRegion !== region) return false
      if (category !== 'All' && t.category !== category) return false
      if (month !== null && !t.bestMonths.includes(month)) return false
      if (q) {
        const hit =
          t.title.toLowerCase().includes(q) ||
          t.country.toLowerCase().includes(q) ||
          t.region.toLowerCase().includes(q) ||
          t.summary.toLowerCase().includes(q)
        if (!hit) return false
      }
      return true
    })

    if (sort === 'price-asc') {
      return [...list].sort((a, b) => a.priceUsd - b.priceUsd)
    }
    if (sort === 'duration-asc') {
      return [...list].sort((a, b) => a.durationDays - b.durationDays)
    }
    return list
  }, [region, category, month, query, sort])

  const comparedTours = compareIds
    .map((id) => TOURS.find((t) => t.id === id))
    .filter((t): t is TourPlan => Boolean(t))

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id)
      if (prev.length >= 2) return [prev[1], id]
      return [...prev, id]
    })
  }

  return (
    <>
      <TerraAtlasHero onNavigate={onNavigate} />

      {/* Filters, Best-Month Strip & Tour Grid */}
      <section id="atlas-grid" className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-[1320px] px-6 md:px-12">
          {/* Top Controls */}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative max-w-[340px] flex-1">
              <Search
                size={15}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9c9891]"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by place or country…"
                className="w-full rounded-full border border-[#e3ded7] bg-[#fbf9f6] py-2.5 pl-10 pr-4 text-[13.5px] text-[#141413] placeholder:text-[#9c9891] focus:border-[#141413] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {WORLD_REGIONS.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRegion(r)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-[12px] font-medium transition-colors ${
                    region === r
                      ? 'bg-[#141413] text-white'
                      : 'border border-[#e3ded7] text-[#6d6a65] hover:border-[#141413]/40 hover:text-[#141413]'
                  }`}
                >
                  {r}
                </button>
              ))}
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                aria-label="Sort tours"
                className="ml-1 cursor-pointer rounded-full border border-[#e3ded7] bg-white px-4 py-2 text-[12px] text-[#141413] focus:border-[#141413] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="duration-asc">Duration: Shortest</option>
              </select>
            </div>
          </div>

          {/* Style Pills */}
          <div className="mt-5 flex flex-wrap gap-2">
            {TOUR_CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] transition-colors ${
                  category === c
                    ? 'bg-[#f4b8a4]/35 font-medium text-[#141413]'
                    : 'bg-[#f6f3ee] text-[#6d6a65] hover:text-[#141413]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Best-Month Calendar Strip */}
          <div className="mt-7 rounded-2xl border border-[#eae6e1] bg-[#fbf9f6] p-4">
            <div className="mb-2.5 flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.14em] text-[#9c9891]">
              <span>When are you hoping to travel?</span>
              {month !== null && (
                <button
                  type="button"
                  onClick={() => setMonth(null)}
                  className="cursor-pointer text-[#141413] underline underline-offset-2"
                >
                  Clear month
                </button>
              )}
            </div>
            <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-6 md:grid-cols-12">
              {MONTHS.map((m, idx) => {
                const active = month === idx
                const isCurrentMonth = new Date().getMonth() === idx
                const count = TOURS.filter((t) =>
                  t.bestMonths.includes(idx)
                ).length
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMonth(active ? null : idx)}
                    className={`relative cursor-pointer rounded-xl py-2 text-center transition-all ${
                      active
                        ? 'bg-[#141413] text-white'
                        : isCurrentMonth
                        ? 'bg-[#fdf1eb] text-[#141413] ring-1 ring-[#e8b49e] hover:bg-[#f4b8a4]/35'
                        : count > 0
                        ? 'bg-white text-[#141413] hover:bg-[#f4b8a4]/25'
                        : 'bg-white/40 text-[#b8b3ab]'
                    }`}
                  >
                    <div className="text-[12px] font-medium">
                      {m}
                      {isCurrentMonth && !active && (
                        <span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-[#ef4444] align-middle" />
                      )}
                    </div>
                    <div
                      className={`text-[10px] ${
                        active ? 'text-white/70' : 'text-[#9c9891]'
                      }`}
                    >
                      {count} trips
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Results Grid */}
          <div className="mt-10 flex items-center justify-between text-[13px] text-[#787570]">
            <span>
              Showing <strong className="font-medium text-[#141413]">{filtered.length}</strong>{' '}
              suggested tour plan{filtered.length === 1 ? '' : 's'}
            </span>
            <span className="hidden sm:inline text-[12px] text-[#9c9891]">
              Select up to 2 trips to compare side by side
            </span>
          </div>

          {filtered.length === 0 ? (
            <div className="my-16 rounded-3xl border border-[#eae6e1] bg-[#fbf9f6] py-16 text-center">
              <p className="font-serif text-[30px] text-[#141413]">
                No routes match this filter yet.
              </p>
              <button
                type="button"
                onClick={() => {
                  setRegion('All')
                  setCategory('All')
                  setMonth(null)
                  setQuery('')
                }}
                className="mt-6 cursor-pointer rounded-full bg-[#141413] px-6 py-2.5 text-[11.5px] font-medium uppercase tracking-[0.12em] text-white"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((tour) => {
                const saved = isWishlisted(tour.id)
                const comparing = compareIds.includes(tour.id)
                return (
                  <article key={tour.id} className="group flex flex-col">
                    <div
                      onClick={() =>
                        onNavigate({ page: 'itinerary', slug: tour.id })
                      }
                      className="relative aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl bg-[#efeae3]"
                    >
                      <img
                        src={tour.image}
                        alt={tour.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.045]"
                      />
                      <span className="absolute left-3.5 top-3.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-[#141413] backdrop-blur-sm">
                        {tour.seasonLabel}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleWishlist(tour.id)
                        }}
                        aria-label={
                          saved
                            ? `Remove ${tour.title} from shortlist`
                            : `Save ${tour.title} to shortlist`
                        }
                        className={`absolute right-3.5 top-3.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full backdrop-blur-sm transition-all ${
                          saved
                            ? 'bg-[#141413] text-[#f4b8a4]'
                            : 'bg-white/90 text-[#141413] hover:bg-white'
                        }`}
                      >
                        <Heart
                          size={15}
                          fill={saved ? 'currentColor' : 'none'}
                        />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between text-[12px] text-[#787570]">
                      <span className="flex items-center gap-2">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: tour.accent }}
                        />
                        {tour.region}, {tour.country}
                      </span>
                      <span>
                        {tour.durationLabel} · {formatDistance(tour.distanceKm)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ page: 'itinerary', slug: tour.id })
                      }
                      className="mt-2 cursor-pointer text-left font-serif text-[28px] leading-[1.12] text-[#141413] transition-colors group-hover:text-[#57544f]"
                    >
                      {tour.title}
                    </button>

                    <p className="mt-2 flex-1 text-[13.5px] leading-[1.64] text-[#6d6a65]">
                      {tour.summary}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-[#eae6e1] pt-4">
                      <span className="text-[13px] text-[#787570]">
                        From{' '}
                        <strong className="font-medium text-[#141413]">
                          {formatPrice(tour.priceUsd)}
                        </strong>
                      </span>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => toggleCompare(tour.id)}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                            comparing
                              ? 'bg-[#141413] text-white'
                              : 'border border-[#e3ded7] text-[#6d6a65] hover:border-[#141413] hover:text-[#141413]'
                          }`}
                        >
                          {comparing ? (
                            <>
                              <Check size={11} /> Added
                            </>
                          ) : (
                            'Compare'
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate({ page: 'itinerary', slug: tour.id })
                          }
                          className="cursor-pointer text-[12px] font-medium text-[#141413] underline-offset-4 hover:underline"
                        >
                          Full plan →
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* Floating Compare Bar */}
      {compareIds.length > 0 && (
        <div className="fixed inset-x-0 bottom-5 z-40 mx-auto flex max-w-[540px] items-center justify-between gap-4 rounded-full border border-[#eae6e1] bg-white/95 px-5 py-3 shadow-[0_18px_50px_rgba(20,20,19,0.14)] backdrop-blur-md">
          <div className="flex items-center gap-2.5 text-[12.5px] text-[#141413]">
            <GitCompareArrows size={15} className="text-[#c98a54]" />
            <span>
              {compareIds.length} route{compareIds.length === 1 ? '' : 's'} selected
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="cursor-pointer rounded-full px-3 py-1.5 text-[11.5px] text-[#787570] hover:text-[#141413]"
            >
              Clear
            </button>
            <button
              type="button"
              disabled={compareIds.length < 2}
              onClick={() => setCompareOpen(true)}
              className="cursor-pointer rounded-full bg-[#141413] px-4 py-1.5 text-[11.5px] font-medium text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              Compare Side by Side
            </button>
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison Modal */}
      {compareOpen && comparedTours.length === 2 && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#141413]/40 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setCompareOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-[820px] overflow-y-auto rounded-3xl border border-[#eae6e1] bg-white p-7 shadow-2xl md:p-9"
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#9c9891]">
                  Route Comparison
                </p>
                <h3 className="font-serif text-[32px] leading-tight text-[#141413]">
                  Two calm horizons, side by side
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCompareOpen(false)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e3ded7] text-[#141413]"
              >
                <X size={16} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {comparedTours.map((t) => (
                <div key={t.id} className="space-y-4">
                  <img
                    src={t.image}
                    alt={t.title}
                    className="aspect-[4/3] w-full rounded-2xl object-cover"
                  />
                  <h4 className="font-serif text-[26px] leading-tight text-[#141413]">
                    {t.title}
                  </h4>
                  <dl className="divide-y divide-[#eae6e1] text-[13px]">
                    {[
                      ['Region', `${t.region}, ${t.country}`],
                      ['Duration', t.durationLabel],
                      ['Best Season', t.seasonLabel],
                      ['Starting Price', formatPrice(t.priceUsd)],
                      ['Pace', `${t.pace} · ${t.paceDetail}`],
                      ['Route Distance', formatDistance(t.distanceKm)],
                      ['CO₂ Footprint', `${t.triptourCo2Kg} kg (vs ${t.flightCo2Kg} kg flight)`],
                      ['Stay Style', t.stay],
                    ].map(([label, val]) => (
                      <div key={label} className="py-2.5">
                        <dt className="text-[10.5px] uppercase tracking-[0.12em] text-[#9c9891]">
                          {label}
                        </dt>
                        <dd className="mt-0.5 text-[#141413]">{val}</dd>
                      </div>
                    ))}
                  </dl>
                  <button
                    type="button"
                    onClick={() => {
                      setCompareOpen(false)
                      onNavigate({ page: 'itinerary', slug: t.id })
                    }}
                    className="w-full cursor-pointer rounded-full bg-[#141413] py-2.5 text-[11.5px] font-medium uppercase tracking-[0.12em] text-white"
                  >
                    Open Full Itinerary
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
