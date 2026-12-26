import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Leaf, Plane, Train } from 'lucide-react'
import Signature from '@originkit/ui/signature'
import { PageHeader } from '../components/PageHeader'
import { LOCAL_HOSTS, SLOW_VS_RUSHED, TOURS } from '../data/tours'
import type { RouteState } from '../types/routes'

interface PhilosophyPageProps {
  onNavigate: (route: RouteState) => void
}

const EASE = [0.22, 1, 0.36, 1] as const

export function PhilosophyPage({ onNavigate }: PhilosophyPageProps) {
  const [mode, setMode] = useState<'slow' | 'rushed'>('slow')
  const [carbonTourId, setCarbonTourId] = useState('alpine-slow-rail')

  const carbonTour = TOURS.find((t) => t.id === carbonTourId) ?? TOURS[0]
  const savedKg = carbonTour.flightCo2Kg - carbonTour.triptourCo2Kg
  const savedPct = Math.round((savedKg / carbonTour.flightCo2Kg) * 100)
  const ratioPct = Math.max(
    10,
    Math.round((carbonTour.triptourCo2Kg / carbonTour.flightCo2Kg) * 100)
  )

  return (
    <>
      <PageHeader
        eyebrow="Philosophy · The Atelier Monograph"
        titleStart="Travel built on"
        titleMuted="restraint,"
        titleEnd="light & care."
        description="Why we limit every departure to twelve travelers, book three-night stays, and trade hurried checklists for scenic rails and family kitchens."
      />

      {/* Founder's Letter with staggered editorial reveal & Signature sign-off */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[780px] px-6 md:px-12">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="mb-5 text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#9c9891]"
          >
            A Letter from Our Founders
          </motion.p>

          <div className="space-y-6 font-serif text-[23px] leading-[1.58] text-[#282725] md:text-[26px]">
            {[
              {
                text: 'We started TripTour after returning from a two-week holiday feeling more tired than the morning we left. Somewhere between overnight connections and crowded lookout points, the quiet joy of simply being somewhere new had disappeared.',
                muted: false,
              },
              {
                text: 'Our promise is intentionally simple: fewer places, deeper rooms, earlier mornings in silence, and evenings that last as long as the last strip of peach on the horizon.',
                muted: true,
              },
              {
                text: 'If a journey gives you back your attention — to a plate of warm buckwheat polenta, to the sound of cedar rain, or to the person sitting across the table — then we have done our work well.',
                muted: true,
              },
            ].map((para, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.75, delay: idx * 0.12, ease: EASE }}
                className={para.muted ? 'text-[#5c5955]' : ''}
              >
                {para.text}
              </motion.p>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
            className="mt-10 flex flex-col items-start"
          >
            <div className="h-[88px] w-[280px]">
              <Signature
                text="Elena Moreau"
                ink="#141413"
                size={54}
                duration={1.9}
                stagger={0}
                delay={0.2}
                outline={true}
                inset={8}
                background="transparent"
              />
            </div>
            <div className="mt-1 text-[12.5px] font-medium text-[#141413]">
              Elena Moreau &amp; Marcus Lind
            </div>
            <div className="text-[12px] text-[#9c9891]">
              Co-founders · Zurich, Kyoto &amp; Lisbon
            </div>
          </motion.div>
        </div>
      </section>

      {/* Interactive Slow vs. Rushed Comparison Timeline with sliding pill & cross-slide rows */}
      <section className="border-t border-[#eae6e1] bg-[#fbf9f6] py-20 md:py-28">
        <div className="mx-auto max-w-[1040px] px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
          >
            <div>
              <p className="mb-3 text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#9c9891]">
                The Rhythm Difference
              </p>
              <h2 className="font-serif text-[clamp(2.3rem,4.4vw,3.8rem)] leading-[1.04] text-[#141413]">
                Seven days,{' '}
                <span className="text-[#7c7974]">two entirely different</span>{' '}
                feelings.
              </h2>
            </div>

            <div className="relative inline-flex rounded-full border border-[#e3ded7] bg-white p-1">
              {(
                [
                  ['slow', 'TripTour Rhythm'],
                  ['rushed', 'Typical Tour Bus'],
                ] as const
              ).map(([id, label]) => {
                const active = mode === id
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setMode(id)}
                    className={`relative z-10 cursor-pointer rounded-full px-5 py-2 text-[12.5px] font-medium transition-colors ${
                      active ? 'text-white' : 'text-[#6d6a65] hover:text-[#141413]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="philosophy-mode-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#141413]"
                      />
                    )}
                    {label}
                  </button>
                )
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="mt-12 divide-y divide-[#e8e3dc] overflow-hidden rounded-3xl border border-[#e8e3dc] bg-white"
          >
            {SLOW_VS_RUSHED.map((row, idx) => (
              <div
                key={row.day}
                className="grid gap-4 px-7 py-6 md:grid-cols-12 md:items-center"
              >
                <div className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#9c9891] md:col-span-3">
                  {row.day}
                </div>
                <div className="relative overflow-hidden md:col-span-9">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${row.day}-${mode}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{
                        duration: 0.32,
                        delay: idx * 0.035,
                        ease: EASE,
                      }}
                      className="flex items-center gap-3"
                    >
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full ${
                          mode === 'slow' ? 'bg-[#91a246]' : 'bg-[#d4a3a3]'
                        }`}
                      />
                      <p
                        className={`font-serif text-[23px] leading-snug ${
                          mode === 'slow' ? 'text-[#141413]' : 'text-[#6d6a65]'
                        }`}
                      >
                        {mode === 'slow' ? row.slow : row.rushed}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Interactive Carbon Ledger Calculator with animated spring bars */}
      <section className="border-t border-[#eae6e1] bg-[#fdf6f2] py-20 md:py-28">
        <div className="mx-auto max-w-[1040px] px-6 md:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="lg:col-span-5"
            >
              <p className="mb-3 flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#6d8320]">
                <Leaf size={13} />
                <span>Carbon Ledger</span>
              </p>
              <h2 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.05] text-[#141413]">
                Measure every{' '}
                <span className="text-[#7c7974]">mile gently.</span>
              </h2>
              <p className="mt-4 text-[14.5px] leading-[1.7] text-[#6d6a65]">
                Pick any TripTour itinerary to compare its regional transit
                emissions against a conventional multi-hop flight trip.
              </p>
              <select
                value={carbonTourId}
                onChange={(e) => setCarbonTourId(e.target.value)}
                aria-label="Choose a route for carbon comparison"
                className="mt-6 w-full cursor-pointer rounded-2xl border border-[#dfd8ce] bg-white px-4 py-3 text-[14px] text-[#141413] transition-colors focus:border-[#141413] focus:outline-none"
              >
                {TOURS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title} ({t.country})
                  </option>
                ))}
              </select>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="rounded-3xl border border-[#e6ddd4] bg-white p-7 shadow-[0_18px_50px_rgba(20,20,19,0.04)] md:p-9 lg:col-span-7"
            >
              <div className="space-y-6">
                <div>
                  <div className="mb-2 flex items-center justify-between text-[13px]">
                    <span className="flex items-center gap-2 text-[#6d6a65]">
                      <Plane size={14} /> Typical regional fly-drive
                    </span>
                    <strong className="font-medium text-[#141413]">
                      {carbonTour.flightCo2Kg} kg CO₂
                    </strong>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-[#f1ece6]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.85, ease: EASE }}
                      className="h-full rounded-full bg-[#d8c4bd]"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between text-[13px]">
                    <span className="flex items-center gap-2 text-[#425216]">
                      <Train size={14} /> TripTour slow route
                    </span>
                    <strong className="font-medium text-[#141413]">
                      {carbonTour.triptourCo2Kg} kg CO₂
                    </strong>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-[#f1ece6]">
                    <motion.div
                      animate={{ width: `${ratioPct}%` }}
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                      className="h-full rounded-full bg-[#7f9339]"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#eae6e1] pt-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={carbonTour.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: EASE }}
                  >
                    <div className="font-serif text-[38px] leading-none text-[#141413]">
                      {savedPct}% lower
                    </div>
                    <div className="mt-1 text-[13px] text-[#6d6a65]">
                      Saves {savedKg} kg CO₂ per guest · 100% balanced via meadow
                      restoration
                    </div>
                  </motion.div>
                </AnimatePresence>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() =>
                    onNavigate({ page: 'itinerary', slug: carbonTour.id })
                  }
                  className="cursor-pointer rounded-full bg-[#141413] px-5 py-2.5 text-[11.5px] font-medium uppercase tracking-[0.12em] text-white"
                >
                  View Route
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Meet Our Local Hosts with staggered editorial card entrances */}
      <section className="border-t border-[#eae6e1] bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="max-w-[600px]"
          >
            <p className="mb-3 text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#9c9891]">
              The People Along the Path
            </p>
            <h2 className="font-serif text-[clamp(2.3rem,4.5vw,3.9rem)] leading-[1.04] text-[#141413]">
              Friends who{' '}
              <span className="text-[#7c7974]">open the door.</span>
            </h2>
          </motion.div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {LOCAL_HOSTS.map((host, idx) => (
              <motion.article
                key={host.name}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.09, ease: EASE }}
                whileHover={{ y: -6 }}
                className="group flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#efeae3]">
                  <img
                    src={host.image}
                    alt={host.place}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                </div>
                <div className="mt-4 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#9c9891]">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: host.accent }}
                  />
                  {host.place}
                </div>
                <h3 className="mt-1.5 font-serif text-[25px] leading-tight text-[#141413]">
                  {host.name}
                </h3>
                <div className="text-[12.5px] text-[#787570]">{host.role}</div>
                <p className="mt-3 font-serif text-[17px] italic leading-[1.45] text-[#4e4b47]">
                  “{host.quote}”
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
