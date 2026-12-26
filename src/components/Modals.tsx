import { useEffect, useState, type FormEvent } from 'react'
import { ArrowRight, Check, X } from 'lucide-react'
import { TOURS } from '../data/tours'
import type { JournalArticle, Journey } from '../data/trips'

interface ItineraryDrawerProps {
  journey: Journey | null
  onClose: () => void
  onReserve: (journeyTitle: string) => void
}

export function ItineraryDrawer({
  journey,
  onClose,
  onReserve,
}: ItineraryDrawerProps) {
  useEffect(() => {
    if (!journey) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [journey, onClose])

  if (!journey) return null

  return (
    <div
      className="fixed inset-0 z-[70] flex justify-end bg-[#141413]/35 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="itinerary-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex h-full w-full max-w-[600px] flex-col overflow-y-auto bg-white shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#eae6e1] bg-white/92 px-7 py-5 backdrop-blur-md">
          <span className="flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#787570]">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: journey.accent }}
            />
            {journey.region}, {journey.country}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close itinerary"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e3ded7] text-[#141413] hover:bg-[#faf8f4]"
          >
            <X size={16} />
          </button>
        </div>

        <div className="aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#efeae3]">
          <img
            src={journey.image}
            alt={journey.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-1 flex-col p-7 md:p-9">
          <h2
            id="itinerary-title"
            className="font-serif text-[38px] leading-[1.06] tracking-[-0.02em] text-[#141413]"
          >
            {journey.title}
          </h2>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#5c5955]">
            {journey.summary}
          </p>

          {/* Key facts grid */}
          <div className="mt-7 grid grid-cols-2 gap-4 rounded-2xl border border-[#eae6e1] bg-[#fbf9f6] p-5 text-[13px]">
            <div>
              <div className="text-[11px] uppercase tracking-[0.12em] text-[#9c9891]">
                Duration
              </div>
              <div className="mt-1 font-medium text-[#141413]">
                {journey.duration}
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.12em] text-[#9c9891]">
                Ideal Season
              </div>
              <div className="mt-1 font-medium text-[#141413]">
                {journey.season}
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.12em] text-[#9c9891]">
                Pace
              </div>
              <div className="mt-1 font-medium text-[#141413]">
                {journey.pace}
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.12em] text-[#9c9891]">
                Group Size
              </div>
              <div className="mt-1 font-medium text-[#141413]">
                {journey.groupSize}
              </div>
            </div>
          </div>

          {/* Day by Day */}
          <div className="mt-9">
            <h3 className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#9c9891]">
              Sample Rhythm
            </h3>
            <div className="mt-5 space-y-6 border-l border-[#eae6e1] pl-6">
              {journey.highlights.map((h) => (
                <div key={h.day} className="relative">
                  <span
                    className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white"
                    style={{ backgroundColor: journey.accent }}
                  />
                  <div className="text-[11.5px] font-medium uppercase tracking-[0.1em] text-[#9c9891]">
                    {h.day}
                  </div>
                  <div className="mt-1 font-serif text-[23px] leading-snug text-[#141413]">
                    {h.title}
                  </div>
                  <p className="mt-1.5 text-[14px] leading-[1.68] text-[#5c5955]">
                    {h.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Inclusions */}
          <div className="mt-9 border-t border-[#eae6e1] pt-7">
            <h3 className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#9c9891]">
              Included in every stay
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#3f3d39]">
              {journey.inclusions.map((inc) => (
                <li key={inc} className="flex items-start gap-2.5">
                  <Check size={15} className="mt-0.5 shrink-0 text-[#6d8320]" />
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Footer Action */}
          <div className="mt-10 flex items-center justify-between gap-4 border-t border-[#eae6e1] pt-6">
            <div>
              <div className="text-[11.5px] uppercase tracking-[0.12em] text-[#9c9891]">
                Starting from
              </div>
              <div className="font-serif text-[32px] leading-none text-[#141413]">
                {journey.price}
                <span className="ml-1 font-sans text-[12px] text-[#787570]">
                  / guest
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onReserve(journey.title)}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#141413] px-6 py-3.5 text-[11.5px] font-medium uppercase tracking-[0.12em] text-white transition-all hover:bg-[#2c2b29]"
            >
              <span>Request This Trip</span>
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

interface TripPlannerModalProps {
  open: boolean
  initialDestination?: string
  onClose: () => void
}

export function TripPlannerModal({
  open,
  initialDestination = '',
  onClose,
}: TripPlannerModalProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <TripPlannerDialog
      key={initialDestination || 'default'}
      initialDestination={initialDestination}
      onClose={onClose}
    />
  )
}

function TripPlannerDialog({
  initialDestination,
  onClose,
}: {
  initialDestination: string
  onClose: () => void
}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [destination, setDestination] = useState(initialDestination)
  const [season, setSeason] = useState('Spring / Early Summer')
  const [guests, setGuests] = useState('2 travelers')
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#141413]/40 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="planner-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[580px] overflow-hidden rounded-3xl border border-[#eae6e1] bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between border-b border-[#eae6e1] px-8 py-6">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#9c9891]">
              TripTour Atelier
            </p>
            <h2
              id="planner-title"
              className="mt-1 font-serif text-[34px] leading-none text-[#141413]"
            >
              Plan a bespoke journey
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close trip planner"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e3ded7] text-[#141413] hover:bg-[#faf8f4]"
          >
            <X size={16} />
          </button>
        </div>

        <div className="max-h-[80vh] overflow-y-auto px-8 py-7">
          {submitted ? (
            <div className="py-10 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#f1f5e4] text-[#556b17]">
                <Check size={22} />
              </div>
              <h3 className="mt-5 font-serif text-[32px] leading-tight text-[#141413]">
                We’ve received your note.
              </h3>
              <p className="mx-auto mt-3 max-w-[380px] text-[14.5px] leading-[1.68] text-[#6d6a65]">
                Thank you, {name || 'traveler'}. One of our journey designers
                will reach out to <strong className="font-medium text-[#141413]">{email}</strong> within one business day with a calm first sketch.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-8 cursor-pointer rounded-full bg-[#141413] px-7 py-3 text-[12px] font-medium uppercase tracking-[0.12em] text-white"
              >
                Return to TripTour
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[11.5px] font-medium uppercase tracking-[0.1em] text-[#787570]">
                    Your Name
                  </span>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Clara Lindholm"
                    className="w-full rounded-xl border border-[#e3ded7] bg-[#fbf9f6] px-4 py-2.5 text-[14px] text-[#141413] placeholder:text-[#a8a39c] focus:border-[#141413] focus:bg-white focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[11.5px] font-medium uppercase tracking-[0.1em] text-[#787570]">
                    Email Address
                  </span>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="clara@example.com"
                    className="w-full rounded-xl border border-[#e3ded7] bg-[#fbf9f6] px-4 py-2.5 text-[14px] text-[#141413] placeholder:text-[#a8a39c] focus:border-[#141413] focus:bg-white focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-1.5 block text-[11.5px] font-medium uppercase tracking-[0.1em] text-[#787570]">
                  Journey or Region of Interest
                </span>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full rounded-xl border border-[#e3ded7] bg-[#fbf9f6] px-4 py-2.5 text-[14px] text-[#141413] focus:border-[#141413] focus:bg-white focus:outline-none"
                >
                  <option value="">Open to inspiration</option>
                  {initialDestination &&
                    !TOURS.some((t) => t.title === initialDestination) && (
                      <option value={initialDestination}>
                        {initialDestination}
                      </option>
                    )}
                  {TOURS.map((t) => (
                    <option key={t.id} value={t.title}>
                      {t.title} ({t.country})
                    </option>
                  ))}
                  <option value="Private Meadow Walks">Private Meadow Walks</option>
                  <option value="Slow Rail Passages">Slow Rail Passages</option>
                  <option value="Farmhouse & Ryokan Stays">Farmhouse & Ryokan Stays</option>
                  <option value="Seasonal Table Gatherings">Seasonal Table Gatherings</option>
                  <option value="Tailor-Made Escapes">Tailor-Made Escapes</option>
                </select>
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[11.5px] font-medium uppercase tracking-[0.1em] text-[#787570]">
                    Preferred Season
                  </span>
                  <select
                    value={season}
                    onChange={(e) => setSeason(e.target.value)}
                    className="w-full rounded-xl border border-[#e3ded7] bg-[#fbf9f6] px-4 py-2.5 text-[14px] text-[#141413] focus:border-[#141413] focus:bg-white focus:outline-none"
                  >
                    <option>Spring / Early Summer</option>
                    <option>Mid Summer</option>
                    <option>Early Autumn</option>
                    <option>Quiet Winter</option>
                    <option>Flexible dates</option>
                  </select>
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-[11.5px] font-medium uppercase tracking-[0.1em] text-[#787570]">
                    Party Size
                  </span>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full rounded-xl border border-[#e3ded7] bg-[#fbf9f6] px-4 py-2.5 text-[14px] text-[#141413] focus:border-[#141413] focus:bg-white focus:outline-none"
                  >
                    <option>Solo traveler</option>
                    <option>2 travelers</option>
                    <option>3 – 5 travelers</option>
                    <option>6 – 12 private group</option>
                  </select>
                </label>
              </div>

              <label className="block">
                <span className="mb-1.5 block text-[11.5px] font-medium uppercase tracking-[0.1em] text-[#787570]">
                  A Note on Pace or Dreams
                </span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us about places you loved, foods you crave, or how slow you’d like the days to feel…"
                  className="w-full resize-none rounded-xl border border-[#e3ded7] bg-[#fbf9f6] px-4 py-3 text-[14px] text-[#141413] placeholder:text-[#a8a39c] focus:border-[#141413] focus:bg-white focus:outline-none"
                />
              </label>

              <button
                type="submit"
                className="group flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#141413] px-7 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] text-white transition-all hover:bg-[#2c2b29]"
              >
                <span>Send Inquiry</span>
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

interface JournalModalProps {
  article: JournalArticle | null
  onClose: () => void
}

export function JournalModal({ article, onClose }: JournalModalProps) {
  useEffect(() => {
    if (!article) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [article, onClose])

  if (!article) return null

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#141413]/40 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-title"
      onClick={onClose}
    >
      <article
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[88vh] w-full max-w-[680px] overflow-y-auto rounded-3xl border border-[#eae6e1] bg-white shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close journal article"
          className="absolute right-5 top-5 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#141413] shadow backdrop-blur hover:bg-white"
        >
          <X size={16} />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden bg-[#efeae3]">
          <img
            src={article.image}
            alt={article.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-8 md:p-11">
          <div className="flex flex-wrap items-center gap-3 text-[11.5px] uppercase tracking-[0.14em] text-[#9c9891]">
            <span>{article.category}</span>
            <span className="h-1 w-1 rounded-full bg-[#d3cdc4]" />
            <span>{article.date}</span>
            <span className="h-1 w-1 rounded-full bg-[#d3cdc4]" />
            <span>{article.readTime}</span>
          </div>

          <h2
            id="article-title"
            className="mt-4 font-serif text-[clamp(2rem,4vw,2.9rem)] leading-[1.08] tracking-[-0.02em] text-[#141413]"
          >
            {article.title}
          </h2>
          <p className="mt-3 text-[13px] text-[#787570]">By {article.author}</p>

          <div className="mt-7 space-y-5 text-[15.5px] leading-[1.78] text-[#45433e]">
            {article.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </article>
    </div>
  )
}
