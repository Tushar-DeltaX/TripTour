import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, Sparkles } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { DAY_MOMENTS, TOURS } from '../data/tours'
import { useApp } from '../context/AppContext'
import type { RouteState } from '../types/routes'

interface ExperiencesPageProps {
  onNavigate: (route: RouteState) => void
  onRequestCustom: (summary: string) => void
}

const EASE = [0.22, 1, 0.36, 1] as const

const STAY_TIERS = [
  { id: 'heritage', label: 'Heritage Guesthouse', perNightUsd: 320 },
  { id: 'boutique', label: 'Boutique Farmhouse / Ryokan', perNightUsd: 490 },
  { id: 'villa', label: 'Private Estate / Villa', perNightUsd: 780 },
]

const TRANSIT_MODES = [
  { id: 'rail', label: 'First-Class Slow Rail', flatUsd: 260 },
  { id: 'chauffeur', label: 'Private Electric Chauffeur', flatUsd: 540 },
  { id: 'boat', label: 'Scenic Rail + Coastal Boat', flatUsd: 620 },
]

const ADDONS = [
  { id: 'table', label: 'Private Meadow Supper', usd: 240 },
  { id: 'botanist', label: 'Local Botanist Guide', usd: 190 },
  { id: 'sauna', label: 'Thermal Springs / Sauna Access', usd: 160 },
  { id: 'studio', label: 'Artisan Tea or Craft Studio', usd: 140 },
]

export function ExperiencesPage({
  onNavigate,
  onRequestCustom,
}: ExperiencesPageProps) {
  const { formatPrice } = useApp()

  const [landscape, setLandscape] = useState<'meadow' | 'coast' | 'mountain' | 'garden'>('meadow')
  const [pace, setPace] = useState<'Unhurried' | 'Gentle' | 'Moderate'>('Unhurried')
  const [seasonPick, setSeasonPick] = useState<'spring' | 'summer' | 'autumn'>('summer')

  const [nights, setNights] = useState(7)
  const [stayId, setStayId] = useState('boutique')
  const [transitId, setTransitId] = useState('rail')
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['table', 'botanist'])

  const [momentIdx, setMomentIdx] = useState(4)
  const activeMoment = DAY_MOMENTS[momentIdx]

  const matchedTours = useMemo(() => {
    const seasonMonths =
      seasonPick === 'spring'
        ? [2, 3, 4]
        : seasonPick === 'summer'
        ? [5, 6, 7]
        : [8, 9, 10]

    return [...TOURS]
      .map((t) => {
        let score = 0
        if (t.landscapeTag === landscape) score += 3
        if (t.pace === pace) score += 2
        if (t.bestMonths.some((m) => seasonMonths.includes(m))) score += 2
        return { tour: t, score }
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 2)
      .map((entry) => entry.tour)
  }, [landscape, pace, seasonPick])

  const stay = STAY_TIERS.find((s) => s.id === stayId) ?? STAY_TIERS[1]
  const transit = TRANSIT_MODES.find((m) => m.id === transitId) ?? TRANSIT_MODES[0]
  const addonsTotal = selectedAddons.reduce(
    (sum, id) => sum + (ADDONS.find((a) => a.id === id)?.usd ?? 0),
    0
  )
  const composerTotalUsd = nights * stay.perNightUsd + transit.flatUsd + addonsTotal

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  return (
    <>
      <PageHeader
        eyebrow="Experiences · Interactive Trip Studio"
        titleStart="Compose a trip"
        titleMuted="tuned to your"
        titleEnd="own pace."
        description="Match your mood to our suggested tour plans, assemble a live custom estimate, or slide through the soft rhythm of a single TripTour day."
      />

      {/* 1. Mood / Vibe Matcher with live card morphing */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12">
          <div className="grid gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="lg:col-span-5"
            >
              <p className="mb-3 flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#9c9891]">
                <Sparkles size={13} className="text-[#c98a54]" />
                <span>Mood Matcher</span>
              </p>
              <h2 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.05] text-[#141413]">
                Tell us what{' '}
                <span className="text-[#7c7974]">calls you.</span>
              </h2>

              <div className="mt-8 space-y-6">
                <div>
                  <div className="mb-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#9c9891]">
                    Preferred Landscape
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        ['meadow', 'Wildflower Meadows'],
                        ['coast', 'Quiet Coast'],
                        ['mountain', 'Alpine Peaks'],
                        ['garden', 'Moss Gardens'],
                      ] as const
                    ).map(([id, label]) => (
                      <motion.button
                        key={id}
                        whileTap={{ scale: 0.96 }}
                        type="button"
                        onClick={() => setLandscape(id)}
                        className={`cursor-pointer rounded-full px-4 py-2 text-[12.5px] transition-colors ${
                          landscape === id
                            ? 'bg-[#141413] text-white'
                            : 'border border-[#e3ded7] text-[#5c5955] hover:border-[#141413]'
                        }`}
                      >
                        {label}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#9c9891]">
                    Daily Rhythm
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(['Unhurried', 'Gentle', 'Moderate'] as const).map((p) => (
                      <motion.button
                        key={p}
                        whileTap={{ scale: 0.96 }}
                        type="button"
                        onClick={() => setPace(p)}
                        className={`cursor-pointer rounded-full px-4 py-2 text-[12.5px] transition-colors ${
                          pace === p
                            ? 'bg-[#141413] text-white'
                            : 'border border-[#e3ded7] text-[#5c5955] hover:border-[#141413]'
                        }`}
                      >
                        {p}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#9c9891]">
                    Ideal Season
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        ['spring', 'Spring Bloom'],
                        ['summer', 'Long Summer'],
                        ['autumn', 'Golden Autumn'],
                      ] as const
                    ).map(([id, label]) => (
                      <motion.button
                        key={id}
                        whileTap={{ scale: 0.96 }}
                        type="button"
                        onClick={() => setSeasonPick(id)}
                        className={`cursor-pointer rounded-full px-4 py-2 text-[12.5px] transition-colors ${
                          seasonPick === id
                            ? 'bg-[#141413] text-white'
                            : 'border border-[#e3ded7] text-[#5c5955] hover:border-[#141413]'
                        }`}
                      >
                        {label}
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Matched Recommendations with smooth enter/exit transitions */}
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              <AnimatePresence mode="popLayout">
                {matchedTours.map((tour, idx) => (
                  <motion.article
                    key={`${tour.id}-${landscape}-${pace}-${seasonPick}`}
                    layout
                    initial={{ opacity: 0, y: 20, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -14, scale: 0.97 }}
                    transition={{ duration: 0.42, delay: idx * 0.08, ease: EASE }}
                    whileHover={{ y: -6 }}
                    onClick={() =>
                      onNavigate({ page: 'itinerary', slug: tour.id })
                    }
                    className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#eae6e1] bg-[#fbf9f6] transition-shadow hover:bg-white hover:shadow-[0_22px_55px_rgba(20,20,19,0.08)]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#efeae3]">
                      <img
                        src={tour.image}
                        alt={tour.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1 text-[10.5px] font-medium uppercase tracking-[0.1em] text-[#141413]">
                        {idx === 0 ? 'Best Match' : 'Also Recommended'}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="text-[12px] text-[#787570]">
                        {tour.region}, {tour.country} · {tour.seasonLabel}
                      </div>
                      <h3 className="mt-2 font-serif text-[28px] leading-tight text-[#141413]">
                        {tour.title}
                      </h3>
                      <p className="mt-2 flex-1 text-[13.5px] leading-[1.64] text-[#6d6a65]">
                        {tour.summary}
                      </p>
                      <div className="mt-5 flex items-center justify-between border-t border-[#eae6e1] pt-4">
                        <span className="text-[13px] font-medium text-[#141413]">
                          {formatPrice(tour.priceUsd)}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#141413]">
                          Open plan <ArrowRight size={13} />
                        </span>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Custom Trip Composer */}
      <section className="border-t border-[#eae6e1] bg-[#fbf9f6] py-20 md:py-28">
        <div className="mx-auto max-w-[1200px] px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="max-w-[620px]"
          >
            <p className="mb-3 text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#9c9891]">
              Custom Trip Composer
            </p>
            <h2 className="font-serif text-[clamp(2.3rem,4.4vw,3.7rem)] leading-[1.04] text-[#141413]">
              Sketch your{' '}
              <span className="text-[#7c7974]">own investment.</span>
            </h2>
          </motion.div>

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="space-y-8 rounded-3xl border border-[#e6e0d8] bg-white p-7 md:p-9 lg:col-span-7"
            >
              <div>
                <div className="mb-3 flex justify-between text-[13px]">
                  <span className="font-medium text-[#141413]">
                    Length of stay
                  </span>
                  <motion.span
                    key={nights}
                    initial={{ scale: 1.15, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="font-serif text-[22px] leading-none text-[#141413]"
                  >
                    {nights} nights
                  </motion.span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={14}
                  value={nights}
                  onChange={(e) => setNights(Number(e.target.value))}
                  aria-label="Number of nights"
                  className="w-full cursor-pointer accent-[#141413]"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[#9c9891]">
                  <span>4 nights</span>
                  <span>14 nights</span>
                </div>
              </div>

              <div>
                <div className="mb-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#9c9891]">
                  Accommodation Character
                </div>
                <div className="grid gap-2.5 sm:grid-cols-3">
                  {STAY_TIERS.map((s) => (
                    <motion.button
                      key={s.id}
                      whileTap={{ scale: 0.97 }}
                      type="button"
                      onClick={() => setStayId(s.id)}
                      className={`cursor-pointer rounded-2xl border p-4 text-left transition-all ${
                        stayId === s.id
                          ? 'border-[#141413] bg-[#fbf9f6]'
                          : 'border-[#eae6e1] hover:border-[#c8bfb4]'
                      }`}
                    >
                      <div className="text-[13px] font-medium text-[#141413]">
                        {s.label}
                      </div>
                      <div className="mt-1 text-[12px] text-[#787570]">
                        {formatPrice(s.perNightUsd)} / night
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#9c9891]">
                  Movement Style
                </div>
                <div className="flex flex-wrap gap-2">
                  {TRANSIT_MODES.map((m) => (
                    <motion.button
                      key={m.id}
                      whileTap={{ scale: 0.96 }}
                      type="button"
                      onClick={() => setTransitId(m.id)}
                      className={`cursor-pointer rounded-full px-4 py-2 text-[12.5px] transition-colors ${
                        transitId === m.id
                          ? 'bg-[#141413] text-white'
                          : 'border border-[#e3ded7] text-[#5c5955] hover:border-[#141413]'
                      }`}
                    >
                      {m.label} (+{formatPrice(m.flatUsd)})
                    </motion.button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#9c9891]">
                  Quiet Moments &amp; Add-ons
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {ADDONS.map((a) => {
                    const active = selectedAddons.includes(a.id)
                    return (
                      <motion.button
                        key={a.id}
                        whileTap={{ scale: 0.97 }}
                        type="button"
                        onClick={() => toggleAddon(a.id)}
                        className={`flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 text-left text-[13px] transition-all ${
                          active
                            ? 'border-[#141413] bg-[#fbf9f6] text-[#141413]'
                            : 'border-[#eae6e1] text-[#6d6a65] hover:border-[#c8bfb4]'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className={`flex h-4 w-4 items-center justify-center rounded-full border transition-colors ${
                              active
                                ? 'border-[#141413] bg-[#141413] text-white'
                                : 'border-[#cfc8bf]'
                            }`}
                          >
                            {active && <Check size={10} strokeWidth={3} />}
                          </span>
                          {a.label}
                        </span>
                        <span className="font-medium">
                          +{formatPrice(a.usd)}
                        </span>
                      </motion.button>
                    )
                  })}
                </div>
              </div>
            </motion.div>

            {/* Live Animated Estimate Summary */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
              className="flex flex-col justify-between rounded-3xl border border-[#e6e0d8] bg-[#fdf6f2] p-8 lg:col-span-5"
            >
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#9c9891]">
                  Live Sketch Estimate
                </p>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={composerTotalUsd}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22, ease: EASE }}
                    className="mt-3 font-serif text-[54px] leading-none text-[#141413]"
                  >
                    {formatPrice(composerTotalUsd)}
                  </motion.div>
                </AnimatePresence>
                <p className="mt-2 text-[13px] text-[#787570]">
                  Estimated per guest · {nights} nights · {stay.label}
                </p>

                <dl className="mt-8 divide-y divide-[#e8dfd7] text-[13.5px]">
                  <div className="flex justify-between py-3">
                    <dt className="text-[#6d6a65]">
                      Stays ({nights} × {formatPrice(stay.perNightUsd)})
                    </dt>
                    <dd className="font-medium text-[#141413]">
                      {formatPrice(nights * stay.perNightUsd)}
                    </dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-[#6d6a65]">{transit.label}</dt>
                    <dd className="font-medium text-[#141413]">
                      {formatPrice(transit.flatUsd)}
                    </dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-[#6d6a65]">
                      Experiences ({selectedAddons.length} selected)
                    </dt>
                    <dd className="font-medium text-[#141413]">
                      {formatPrice(addonsTotal)}
                    </dd>
                  </div>
                </dl>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() =>
                  onRequestCustom(
                    `Custom ${nights}-night ${stay.label} with ${transit.label} (${formatPrice(composerTotalUsd)})`
                  )
                }
                className="group mt-8 flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#141413] px-6 py-3.5 text-[11.5px] font-medium uppercase tracking-[0.14em] text-white hover:bg-[#2c2b29]"
              >
                <span>Bring This Sketch to Life</span>
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Day-in-the-Life Interactive Hour Scrubber with animated sky & sliding pill */}
      <section className="border-t border-[#eae6e1] bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1040px] px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="text-center"
          >
            <p className="mb-3 text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#9c9891]">
              One Quiet Day
            </p>
            <h2 className="font-serif text-[clamp(2.3rem,4.4vw,3.7rem)] leading-[1.04] text-[#141413]">
              Follow the light{' '}
              <span className="text-[#7c7974]">hour by hour.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="mt-10 rounded-3xl border border-[#eae6e1] p-8 transition-all duration-700 md:p-12"
            style={{ background: activeMoment.sky, color: activeMoment.ink }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMoment.hour}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.36, ease: EASE }}
              >
                <div className="flex flex-wrap items-center justify-between gap-4 text-[12px] font-medium uppercase tracking-[0.16em] opacity-70">
                  <span>{activeMoment.hour}</span>
                  <span>{activeMoment.phase}</span>
                </div>
                <h3 className="mt-4 font-serif text-[clamp(2rem,4vw,3.4rem)] leading-[1.06]">
                  {activeMoment.title}
                </h3>
                <p className="mt-4 max-w-[580px] text-[15.5px] leading-[1.72] opacity-85">
                  {activeMoment.note}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 grid grid-cols-5 gap-2">
              {DAY_MOMENTS.map((m, idx) => {
                const active = idx === momentIdx
                return (
                  <button
                    key={m.hour}
                    type="button"
                    onClick={() => setMomentIdx(idx)}
                    className={`relative z-10 cursor-pointer rounded-full py-2.5 text-[11.5px] font-medium transition-colors ${
                      active
                        ? 'text-white'
                        : 'bg-white/70 text-[#141413] hover:bg-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="day-moment-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#141413]"
                      />
                    )}
                    {m.hour}
                  </button>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
