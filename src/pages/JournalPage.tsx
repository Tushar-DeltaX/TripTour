import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Bookmark,
  Check,
  Copy,
  Headphones,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { JOURNAL_ESSAYS, TOURS, type JournalEssay } from '../data/tours'
import { useApp } from '../context/AppContext'

interface JournalPageProps {
  onOpenEssay: (essay: JournalEssay) => void
}

const EASE = [0.22, 1, 0.36, 1] as const
const TOPICS = ['All', 'Field Notes', 'Slow Rail', 'Culture', 'Craft', 'Seasonal Food'] as const
const CORE_PACKING = [
  'Soft weekender or canvas duffel',
  'Linen shirt & neutral layering tee',
  'Hardcover journal & fountain pen',
  'Reusable insulated water flask',
  'Refillable travel apothecary pouch',
]

type SoundMode = 'off' | 'wind' | 'rain' | 'rail'

export function JournalPage({ onOpenEssay }: JournalPageProps) {
  const {
    isBookmarked,
    toggleBookmark,
    checkedPacking,
    togglePackingItem,
    resetPackingForTour,
  } = useApp()

  const [topic, setTopic] = useState<(typeof TOPICS)[number]>('All')
  const [packTourId, setPackTourId] = useState(TOURS[0].id)
  const [copied, setCopied] = useState(false)
  const [sound, setSound] = useState<SoundMode>('off')

  const audioCtxRef = useRef<AudioContext | null>(null)
  const gainRef = useRef<GainNode | null>(null)
  const sourceRef = useRef<AudioBufferSourceNode | null>(null)

  const stopAudio = () => {
    try {
      sourceRef.current?.stop()
    } catch {}
    sourceRef.current = null
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {})
      audioCtxRef.current = null
    }
  }

  useEffect(() => () => stopAudio(), [])

  const selectSound = (mode: SoundMode) => {
    stopAudio()
    if (mode === sound || mode === 'off') {
      setSound('off')
      return
    }
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      const ctx = new Ctx()
      const bufferSize = ctx.sampleRate * 2
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
      const data = buffer.getChannelData(0)
      let lastOut = 0
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1
        data[i] = (lastOut + 0.02 * white) / 1.02
        lastOut = data[i]
        data[i] *= mode === 'rain' ? 2.6 : mode === 'rail' ? 2.1 : 3.2
      }
      const noise = ctx.createBufferSource()
      noise.buffer = buffer
      noise.loop = true

      const filter = ctx.createBiquadFilter()
      filter.type = mode === 'rain' ? 'bandpass' : 'lowpass'
      filter.frequency.value = mode === 'wind' ? 320 : mode === 'rain' ? 980 : 140
      filter.Q.value = mode === 'rain' ? 0.9 : 1.1

      const gain = ctx.createGain()
      gain.gain.value = mode === 'rain' ? 0.06 : 0.09

      noise.connect(filter)
      filter.connect(gain)
      gain.connect(ctx.destination)
      noise.start()

      audioCtxRef.current = ctx
      gainRef.current = gain
      sourceRef.current = noise
      setSound(mode)
    } catch {
      setSound('off')
    }
  }

  const coverEssay = JOURNAL_ESSAYS[0]
  const restEssays = JOURNAL_ESSAYS.slice(1).filter(
    (e) => topic === 'All' || e.category === topic
  )

  const packTour = TOURS.find((t) => t.id === packTourId) ?? TOURS[0]
  const packList = [...packTour.packingNotes, ...CORE_PACKING]
  const doneCount = packList.filter(
    (item) => checkedPacking[`${packTour.id}:${item}`]
  ).length
  const pct = Math.round((doneCount / packList.length) * 100)

  const handleCopy = () => {
    const text = `TripTour Packing List — ${packTour.title} (${packTour.seasonLabel})\n\n${packList
      .map(
        (item) =>
          `[${checkedPacking[`${packTour.id}:${item}`] ? 'x' : ' '}] ${item}`
      )
      .join('\n')}`
    navigator.clipboard?.writeText(text).catch(() => {})
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <>
      <PageHeader
        eyebrow="Field Journal · Essays & Rituals"
        titleStart="Stories written"
        titleMuted="between morning"
        titleEnd="and dusk."
        description="Essays from our curators on the road, optional ambient field soundscapes while you read, and an interactive seasonal packing list."
      />

      {/* Ambient Soundscape Bar with live animated equalizer bars */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="border-b border-[#eae6e1] bg-[#fbf9f6]"
      >
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-6 py-4 md:px-12">
          <div className="flex items-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.14em] text-[#787570]">
            <Headphones size={14} className="text-[#c98a54]" />
            <span>Reading Room Ambience</span>
            {sound !== 'off' && (
              <span className="ml-1 flex items-end gap-0.5 h-3" aria-hidden="true">
                {[0.6, 1, 0.75].map((h, i) => (
                  <motion.span
                    key={i}
                    animate={{ scaleY: [0.35, h, 0.4] }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.9 + i * 0.2,
                      ease: 'easeInOut',
                    }}
                    className="h-3 w-0.5 origin-bottom rounded-full bg-[#c98a54]"
                  />
                ))}
              </span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ['wind', 'Alpine Wind'],
                ['rain', 'Morning Rain'],
                ['rail', 'Slow Rail Hum'],
              ] as const
            ).map(([id, label]) => {
              const active = sound === id
              return (
                <motion.button
                  key={id}
                  whileTap={{ scale: 0.96 }}
                  type="button"
                  onClick={() => selectSound(id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] transition-colors ${
                    active
                      ? 'bg-[#141413] text-white'
                      : 'border border-[#e3ded7] bg-white text-[#5c5955] hover:border-[#141413]'
                  }`}
                >
                  {active ? <Volume2 size={12} /> : <VolumeX size={12} />}
                  <span>{label}</span>
                </motion.button>
              )
            })}
          </div>
        </div>
      </motion.div>

      {/* Featured Cover Story */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12">
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: EASE }}
            onClick={() => onOpenEssay(coverEssay)}
            className="group grid cursor-pointer gap-8 overflow-hidden rounded-3xl border border-[#eae6e1] bg-[#fbf9f6] transition-shadow hover:shadow-[0_24px_65px_rgba(20,20,19,0.06)] lg:grid-cols-12"
          >
            <div className="aspect-[16/10] overflow-hidden bg-[#efeae3] lg:col-span-7 lg:aspect-auto">
              <img
                src={coverEssay.image}
                alt={coverEssay.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </div>
            <div className="flex flex-col justify-center p-8 lg:col-span-5 lg:p-11">
              <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.16em] text-[#9c9891]">
                <span>Cover Essay · {coverEssay.readTime}</span>
                <motion.button
                  whileTap={{ scale: 0.85 }}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleBookmark(coverEssay.id)
                  }}
                  aria-label="Bookmark cover essay"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#e3ded7] bg-white text-[#141413]"
                >
                  <Bookmark
                    size={13}
                    fill={isBookmarked(coverEssay.id) ? '#141413' : 'none'}
                  />
                </motion.button>
              </div>
              <h2 className="mt-4 font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.08] text-[#141413]">
                {coverEssay.title}
              </h2>
              <p className="mt-4 text-[14.5px] leading-[1.7] text-[#6d6a65]">
                {coverEssay.excerpt}
              </p>
              <div className="mt-7 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.12em] text-[#141413]">
                <span>Read full essay</span>
                <ArrowRight
                  size={13}
                  className="transition-transform group-hover:translate-x-1"
                />
              </div>
            </div>
          </motion.article>

          {/* Sliding Topic Filter Pills */}
          <div className="mt-16 flex flex-wrap gap-2">
            {TOPICS.map((t) => {
              const active = topic === t
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTopic(t)}
                  className={`relative z-10 cursor-pointer rounded-full px-4 py-2 text-[12px] font-medium transition-colors ${
                    active
                      ? 'text-white'
                      : 'border border-[#e3ded7] text-[#6d6a65] hover:border-[#141413]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="journal-topic-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#141413]"
                    />
                  )}
                  {t}
                </button>
              )
            })}
          </div>

          {/* Animated Essays Grid */}
          <motion.div layout className="mt-10 grid gap-9 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {restEssays.map((essay, idx) => {
                const saved = isBookmarked(essay.id)
                return (
                  <motion.article
                    key={essay.id}
                    layout
                    initial={{ opacity: 0, y: 20, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.4, delay: idx * 0.06, ease: EASE }}
                    whileHover={{ y: -5 }}
                    onClick={() => onOpenEssay(essay)}
                    className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#eae6e1] bg-white transition-shadow hover:shadow-[0_18px_50px_rgba(20,20,19,0.06)]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#efeae3]">
                      <img
                        src={essay.image}
                        alt={essay.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                      <motion.button
                        whileTap={{ scale: 0.85 }}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleBookmark(essay.id)
                        }}
                        aria-label={`Bookmark ${essay.title}`}
                        className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#141413] backdrop-blur"
                      >
                        <Bookmark
                          size={14}
                          fill={saved ? '#141413' : 'none'}
                        />
                      </motion.button>
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#9c9891]">
                        {essay.category} · {essay.date} · {essay.readTime}
                      </div>
                      <h3 className="mt-2.5 font-serif text-[29px] leading-[1.12] text-[#141413]">
                        {essay.title}
                      </h3>
                      <p className="mt-2.5 flex-1 text-[14px] leading-[1.66] text-[#6d6a65]">
                        {essay.excerpt}
                      </p>
                      <div className="mt-5 text-[12px] font-medium text-[#141413]">
                        By {essay.author}
                      </div>
                    </div>
                  </motion.article>
                )
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Interactive Minimalist Packing List Generator with animated checklist & progress bar */}
      <section className="border-t border-[#eae6e1] bg-[#fdf6f2] py-20 md:py-28">
        <div className="mx-auto max-w-[1040px] px-6 md:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="lg:col-span-5"
            >
              <p className="mb-3 text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#9c9891]">
                Interactive Utility
              </p>
              <h2 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.05] text-[#141413]">
                Minimalist{' '}
                <span className="text-[#7c7974]">packing ritual.</span>
              </h2>
              <p className="mt-4 text-[14.5px] leading-[1.7] text-[#6d6a65]">
                Choose a suggested tour plan to generate a calm, season-matched
                checklist saved automatically in your browser.
              </p>

              <select
                value={packTourId}
                onChange={(e) => setPackTourId(e.target.value)}
                aria-label="Choose destination for packing list"
                className="mt-6 w-full cursor-pointer rounded-2xl border border-[#dfd8ce] bg-white px-4 py-3 text-[14px] text-[#141413] focus:border-[#141413] focus:outline-none"
              >
                {TOURS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title} ({t.seasonLabel})
                  </option>
                ))}
              </select>

              <p className="mt-4 text-[13px] text-[#6d6a65]">
                <strong>Weather note:</strong> {packTour.weatherNote}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="rounded-3xl border border-[#e6ddd4] bg-white p-7 md:p-8 lg:col-span-7"
            >
              <div className="flex items-center justify-between border-b border-[#eae6e1] pb-4">
                <div>
                  <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#9c9891]">
                    Packed Progress
                  </div>
                  <div className="font-serif text-[28px] leading-tight text-[#141413]">
                    {doneCount} of {packList.length} essentials ({pct}%)
                  </div>
                </div>
                <div className="flex gap-2">
                  <motion.button
                    whileTap={{ rotate: -180, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    type="button"
                    onClick={() => resetPackingForTour(packTour.id)}
                    aria-label="Reset checklist"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e3ded7] text-[#5c5955] hover:border-[#141413]"
                  >
                    <RotateCcw size={14} />
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#141413] px-4 py-2 text-[11.5px] font-medium text-white"
                  >
                    {copied ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copied ? 'Copied' : 'Copy List'}</span>
                  </motion.button>
                </div>
              </div>

              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#f0ebe4]">
                <motion.div
                  animate={{ width: `${pct}%` }}
                  transition={{ type: 'spring', stiffness: 140, damping: 22 }}
                  className="h-full rounded-full bg-[#8aa228]"
                />
              </div>

              <ul className="mt-6 space-y-2.5">
                {packList.map((item, idx) => {
                  const key = `${packTour.id}:${item}`
                  const checked = Boolean(checkedPacking[key])
                  return (
                    <motion.li
                      key={`${packTour.id}-${item}`}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.28, delay: idx * 0.03, ease: EASE }}
                    >
                      <button
                        type="button"
                        onClick={() => togglePackingItem(key)}
                        className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-left text-[14px] transition-colors ${
                          checked
                            ? 'border-[#d6e0b8] bg-[#f7faef] text-[#526520] line-through'
                            : 'border-[#eae6e1] bg-[#fbf9f6] text-[#141413] hover:border-[#141413]/40'
                        }`}
                      >
                        <motion.span
                          animate={{ scale: checked ? [1, 1.25, 1] : 1 }}
                          transition={{ duration: 0.25 }}
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            checked
                              ? 'border-[#6d8320] bg-[#6d8320] text-white'
                              : 'border-[#cfc8bf] bg-white'
                          }`}
                        >
                          {checked && <Check size={11} strokeWidth={2.5} />}
                        </motion.span>
                        <span>{item}</span>
                      </button>
                    </motion.li>
                  )
                })}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
