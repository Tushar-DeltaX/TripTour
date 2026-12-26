import { useEffect } from 'react'
import { ArrowRight, Bookmark, Heart, Trash2, X } from 'lucide-react'
import { JOURNAL_ESSAYS, TOURS, type JournalEssay } from '../data/tours'
import { useApp } from '../context/AppContext'
import type { RouteState } from '../types/routes'

interface ShortlistDrawerProps {
  open: boolean
  onClose: () => void
  onNavigate: (route: RouteState) => void
  onOpenEssay: (essay: JournalEssay) => void
  onAttachToInquiry: () => void
}

export function ShortlistDrawer({
  open,
  onClose,
  onNavigate,
  onOpenEssay,
  onAttachToInquiry,
}: ShortlistDrawerProps) {
  const {
    wishlist,
    toggleWishlist,
    bookmarks,
    toggleBookmark,
    formatPrice,
  } = useApp()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const savedTours = TOURS.filter((t) => wishlist.includes(t.id))
  const savedEssays = JOURNAL_ESSAYS.filter((e) => bookmarks.includes(e.id))

  return (
    <div
      className="fixed inset-0 z-[95] flex justify-end bg-[#141413]/35 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Shortlist"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-[460px] flex-col bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#eae6e1] px-7 py-5">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#9c9891]">
              Your Shortlist
            </p>
            <h2 className="font-serif text-[30px] leading-tight text-[#141413]">
              Saved notes &amp; routes
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shortlist"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e3ded7] text-[#141413] hover:bg-[#faf8f4]"
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-7 py-6">
          {savedTours.length === 0 && savedEssays.length === 0 ? (
            <div className="py-16 text-center">
              <Heart size={28} className="mx-auto text-[#d6cfc7]" strokeWidth={1.3} />
              <p className="mt-4 font-serif text-[26px] text-[#141413]">
                Your shortlist is quiet.
              </p>
              <p className="mx-auto mt-2 max-w-[280px] text-[13.5px] leading-[1.65] text-[#787570]">
                Tap the heart on any tour plan or bookmark a journal essay to
                collect ideas here across visits.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose()
                  onNavigate({ page: 'destinations' })
                }}
                className="mt-7 cursor-pointer rounded-full bg-[#141413] px-6 py-2.5 text-[11.5px] font-medium uppercase tracking-[0.12em] text-white"
              >
                Explore Atlas
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {savedTours.length > 0 && (
                <div>
                  <div className="mb-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#9c9891]">
                    <Heart size={12} />
                    <span>Saved Tour Plans ({savedTours.length})</span>
                  </div>
                  <div className="space-y-3">
                    {savedTours.map((tour) => (
                      <div
                        key={tour.id}
                        className="flex items-center gap-3.5 rounded-2xl border border-[#eae6e1] bg-[#fbf9f6] p-3"
                      >
                        <img
                          src={tour.image}
                          alt={tour.title}
                          onClick={() => {
                            onClose()
                            onNavigate({ page: 'itinerary', slug: tour.id })
                          }}
                          className="h-16 w-20 cursor-pointer rounded-xl object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <button
                            type="button"
                            onClick={() => {
                              onClose()
                              onNavigate({ page: 'itinerary', slug: tour.id })
                            }}
                            className="cursor-pointer truncate text-left font-serif text-[21px] leading-tight text-[#141413] hover:underline"
                          >
                            {tour.title}
                          </button>
                          <div className="mt-0.5 text-[12px] text-[#787570]">
                            {tour.durationLabel} · {formatPrice(tour.priceUsd)}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(tour.id)}
                          aria-label={`Remove ${tour.title}`}
                          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#9c9891] hover:bg-white hover:text-[#141413]"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {savedEssays.length > 0 && (
                <div>
                  <div className="mb-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#9c9891]">
                    <Bookmark size={12} />
                    <span>Bookmarked Essays ({savedEssays.length})</span>
                  </div>
                  <div className="space-y-3">
                    {savedEssays.map((essay) => (
                      <div
                        key={essay.id}
                        className="flex items-start justify-between gap-3 rounded-2xl border border-[#eae6e1] bg-[#fbf9f6] p-4"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onClose()
                            onOpenEssay(essay)
                          }}
                          className="cursor-pointer text-left"
                        >
                          <div className="font-serif text-[20px] leading-snug text-[#141413] hover:underline">
                            {essay.title}
                          </div>
                          <div className="mt-1 text-[12px] text-[#787570]">
                            {essay.category} · {essay.readTime}
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleBookmark(essay.id)}
                          aria-label={`Remove bookmark ${essay.title}`}
                          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#9c9891] hover:bg-white hover:text-[#141413]"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {savedTours.length > 0 && (
          <div className="border-t border-[#eae6e1] bg-white p-6">
            <button
              type="button"
              onClick={() => {
                onClose()
                onAttachToInquiry()
              }}
              className="group flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#141413] px-6 py-3.5 text-[11.5px] font-medium uppercase tracking-[0.14em] text-white hover:bg-[#2c2b29]"
            >
              <span>Inquire About Saved Routes</span>
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
