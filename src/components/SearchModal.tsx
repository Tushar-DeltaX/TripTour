import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, BookOpen, Compass, Search, X } from 'lucide-react'
import { JOURNAL_ESSAYS, MONTHS, TOURS, type JournalEssay } from '../data/tours'
import { useApp } from '../context/AppContext'
import type { RouteState } from '../types/routes'

interface SearchModalProps {
  open: boolean
  onClose: () => void
  onNavigate: (route: RouteState) => void
  onOpenEssay: (essay: JournalEssay) => void
}

export function SearchModal({
  open,
  onClose,
  onNavigate,
  onOpenEssay,
}: SearchModalProps) {
  const [query, setQuery] = useState('')
  const { formatPrice } = useApp()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const tourMatches = TOURS.filter((t) => {
      if (!q) return true
      const monthNames = t.bestMonths.map((m) => MONTHS[m].toLowerCase()).join(' ')
      return (
        t.title.toLowerCase().includes(q) ||
        t.country.toLowerCase().includes(q) ||
        t.region.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        monthNames.includes(q)
      )
    }).slice(0, q ? 8 : 5)

    const essayMatches = JOURNAL_ESSAYS.filter((e) => {
      if (!q) return true
      return (
        e.title.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        e.excerpt.toLowerCase().includes(q)
      )
    }).slice(0, q ? 5 : 3)

    return { tours: tourMatches, essays: essayMatches }
  }, [query])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-[#141413]/38 px-4 pt-[12vh] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Quick Search"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[640px] overflow-hidden rounded-3xl border border-[#eae6e1] bg-white shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-[#eae6e1] px-6 py-4">
          <Search size={18} className="shrink-0 text-[#9c9891]" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search places, countries, seasons (e.g. June, Kyoto, Rail)…"
            className="w-full bg-transparent text-[15px] text-[#141413] placeholder:text-[#a8a39c] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#e3ded7] text-[#141413] hover:bg-[#faf8f4]"
          >
            <X size={14} />
          </button>
        </div>

        <div className="max-h-[62vh] overflow-y-auto p-4 sm:p-5">
          {results.tours.length === 0 && results.essays.length === 0 ? (
            <div className="py-12 text-center text-[14px] text-[#787570]">
              No matching journeys or essays for “{query}”.
            </div>
          ) : (
            <div className="space-y-6">
              {results.tours.length > 0 && (
                <div>
                  <div className="mb-2.5 flex items-center gap-2 px-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#9c9891]">
                    <Compass size={12} />
                    <span>Suggested Tour Plans</span>
                  </div>
                  <div className="space-y-1">
                    {results.tours.map((tour) => (
                      <button
                        key={tour.id}
                        type="button"
                        onClick={() => {
                          setQuery('')
                          onClose()
                          onNavigate({ page: 'itinerary', slug: tour.id })
                        }}
                        className="group flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl p-2.5 text-left transition-colors hover:bg-[#fbf9f6]"
                      >
                        <div className="flex items-center gap-3.5">
                          <img
                            src={tour.image}
                            alt={tour.title}
                            className="h-11 w-14 rounded-lg object-cover"
                          />
                          <div>
                            <div className="font-serif text-[20px] leading-tight text-[#141413]">
                              {tour.title}
                            </div>
                            <div className="text-[12px] text-[#787570]">
                              {tour.region}, {tour.country} · {tour.seasonLabel}
                            </div>
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-2 text-[12.5px] font-medium text-[#141413]">
                          <span>{formatPrice(tour.priceUsd)}</span>
                          <ArrowRight
                            size={13}
                            className="text-[#9c9891] transition-transform group-hover:translate-x-0.5 group-hover:text-[#141413]"
                          />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.essays.length > 0 && (
                <div>
                  <div className="mb-2.5 flex items-center gap-2 px-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#9c9891]">
                    <BookOpen size={12} />
                    <span>Field Journal</span>
                  </div>
                  <div className="space-y-1">
                    {results.essays.map((essay) => (
                      <button
                        key={essay.id}
                        type="button"
                        onClick={() => {
                          setQuery('')
                          onClose()
                          onOpenEssay(essay)
                        }}
                        className="group flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl p-2.5 text-left transition-colors hover:bg-[#fbf9f6]"
                      >
                        <div>
                          <div className="font-serif text-[19px] leading-tight text-[#141413]">
                            {essay.title}
                          </div>
                          <div className="text-[12px] text-[#787570]">
                            {essay.category} · {essay.readTime}
                          </div>
                        </div>
                        <ArrowRight
                          size={13}
                          className="shrink-0 text-[#9c9891] transition-transform group-hover:translate-x-0.5 group-hover:text-[#141413]"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#eae6e1] bg-[#fbf9f6] px-6 py-3 text-[11.5px] text-[#9c9891]">
          <span>Jump anywhere with the TripTour signature transition</span>
          <span className="hidden sm:inline">ESC to close</span>
        </div>
      </div>
    </div>
  )
}
