import { useEffect, useState, type FormEvent } from 'react'
import { ArrowRight, Calendar, Check, Minus, Plus } from 'lucide-react'
import HoloFlipBadge from '@originkit/ui/holo-flip-badge'
import { PageHeader } from '../components/PageHeader'
import { FAQ_ITEMS, TOURS } from '../data/tours'
import { useApp } from '../context/AppContext'

interface ContactPageProps {
  prefillNote?: string
}

const STUDIOS = [
  {
    name: 'Zurich Studio',
    tz: 'Europe/Zurich',
    tzShort: 'CET',
    email: 'hello@triptour.travel',
    focus: 'Alpine rail, Dolomites & Engadin route curation. Mon–Fri, 09:00–18:00 CET.',
    edition: 'Switzerland',
    coords: '47.37° N, 8.54° E',
    accent: '#91a246',
    holoTint: '#DCEAC7',
    image: TOURS.find((t) => t.id === 'engadin-highlands')!.image,
    stats: [
      { label: 'Rail', value: 94 },
      { label: 'Alpine', value: 88 },
      { label: 'Guides', value: 96 },
    ],
  },
  {
    name: 'Kyoto Desk',
    tz: 'Asia/Tokyo',
    tzShort: 'JST',
    email: 'kyoto@triptour.travel',
    focus: 'Rural ryokans, temple dawns & Hokkaido flower hills. Mon–Fri, 09:00–18:00 JST.',
    edition: 'Japan',
    coords: '35.01° N, 135.77° E',
    accent: '#f4b8a4',
    holoTint: '#F8D6C9',
    image: TOURS.find((t) => t.id === 'kyoto-moss-gardens')!.image,
    stats: [
      { label: 'Ryokans', value: 92 },
      { label: 'Tea Craft', value: 98 },
      { label: 'Gardens', value: 90 },
    ],
  },
  {
    name: 'Lisbon Atelier',
    tz: 'Europe/Lisbon',
    tzShort: 'WET',
    email: 'lisbon@triptour.travel',
    focus: 'Coastal paths, Nordic midnight light & private groups. Mon–Fri, 09:00–18:00 WET.',
    edition: 'Portugal',
    coords: '38.72° N, 9.14° W',
    accent: '#eab848',
    holoTint: '#F4E3B6',
    image: TOURS.find((t) => t.id === 'lofoten-midnight-sun')!.image,
    stats: [
      { label: 'Coast', value: 91 },
      { label: 'Fjords', value: 86 },
      { label: 'Groups', value: 95 },
    ],
  },
]

const TEA_SLOTS = ['10:00 CET', '12:30 CET', '15:00 CET', '17:30 CET']

export function ContactPage({ prefillNote = '' }: ContactPageProps) {
  const { wishlist } = useApp()
  const [now, setNow] = useState(() => new Date())
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [openFaq, setOpenFaq] = useState<number>(0)

  // Multi-step brief state
  const [regionIdea, setRegionIdea] = useState('Open to suggestion')
  const [season, setSeason] = useState('Spring / Early Summer')
  const [pace, setPace] = useState('Unhurried')
  const [guests, setGuests] = useState('2 travelers')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [notes, setNotes] = useState(prefillNote)
  const [briefSent, setBriefSent] = useState(false)

  // Tea chat booking state
  const [teaStudio, setTeaStudio] = useState('Zurich Studio')
  const [teaSlot, setTeaSlot] = useState(TEA_SLOTS[0])
  const [teaDate, setTeaDate] = useState('Next Tuesday')
  const [teaBooked, setTeaBooked] = useState(false)

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30000)
    return () => window.clearInterval(id)
  }, [])

  const formatStudioClock = (tz: string) => {
    const time = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: tz,
      hour12: false,
    }).format(now)
    const hour = Number(time.split(':')[0])
    const open = hour >= 9 && hour < 18
    return { time, open }
  }

  const savedTourNames = TOURS.filter((t) => wishlist.includes(t.id)).map(
    (t) => t.title
  )

  const handleBriefSubmit = (e: FormEvent) => {
    e.preventDefault()
    setBriefSent(true)
  }

  return (
    <>
      <PageHeader
        eyebrow="Contact · Private Concierge"
        titleStart="Every quiet trip"
        titleMuted="begins with a"
        titleEnd="conversation."
        description="Complete our calm three-step trip brief or book a 20-minute video tea chat with a designer in Zurich, Kyoto, or Lisbon."
      />

      {/* Hanging 3D Holo Flip Badges for Each Global Studio */}
      <section className="border-b border-[#eae6e1] bg-[#fbf9f6] py-12 md:py-16">
        <div className="mx-auto max-w-[1320px] px-6 md:px-12">
          <p className="mb-2 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-[#9c9891]">
            Click any studio pass to flip · Tilt with your cursor
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {STUDIOS.map((s) => {
              const { time, open } = formatStudioClock(s.tz)
              return (
                <div key={s.name} className="flex flex-col items-center">
                  <div className="h-[460px] w-full max-w-[360px]">
                    <HoloFlipBadge
                      background="transparent"
                      cardColor="#FFFFFF"
                      holoTint={s.holoTint}
                      cardName={s.name}
                      cardType={`${open ? 'Open now' : 'Resting'} · ${s.tzShort}`}
                      cardNumber={time}
                      rarity={5}
                      image={s.image}
                      imageFit="cover"
                      imageSize={100}
                      stats={s.stats}
                      size={78}
                      speed={44}
                      swing={46}
                      back={{
                        setName: 'TripTour® Atelier',
                        edition: s.edition,
                        rarityLabel: s.email,
                        flavour: s.focus,
                        illustrator: s.coords,
                      }}
                      advanced={{
                        autoPlay: false,
                        lineY: 11,
                        lineWidth: 74,
                        lineSag: 10,
                        stringLength: 42,
                        wireColor: '#b7afa5',
                        shadowOpacity: 10,
                        textColor: '#141413',
                        mutedColor: '#787570',
                      }}
                      style={{
                        width: '100%',
                        height: '100%',
                        minWidth: 0,
                        minHeight: 0,
                      }}
                    />
                  </div>
                  <a
                    href={`mailto:${s.email}`}
                    className="-mt-4 inline-flex items-center gap-2 rounded-full border border-[#e3ded7] bg-white px-4 py-1.5 text-[12.5px] font-medium text-[#141413] transition-colors hover:border-[#141413]"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: s.accent }}
                    />
                    {s.email}
                  </a>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Multi-Step Brief + 20-Minute Tea Chat */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-[1220px] gap-10 px-6 lg:grid-cols-12 md:px-12">
          {/* 3-Step Trip Brief */}
          <div className="rounded-3xl border border-[#eae6e1] bg-[#fbf9f6] p-7 md:p-10 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e8e3dc] pb-5">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#9c9891]">
                  Step 0{step} of 03
                </p>
                <h2 className="mt-1 font-serif text-[32px] leading-tight text-[#141413]">
                  Bespoke trip brief
                </h2>
              </div>
              <div className="flex gap-1.5">
                {[1, 2, 3].map((n) => (
                  <span
                    key={n}
                    className={`h-1.5 rounded-full transition-all ${
                      n <= step ? 'w-7 bg-[#141413]' : 'w-3 bg-[#d9d2c9]'
                    }`}
                  />
                ))}
              </div>
            </div>

            {briefSent ? (
              <div className="py-12 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#f1f5e4] text-[#4c5e19]">
                  <Check size={22} />
                </div>
                <h3 className="mt-5 font-serif text-[34px] text-[#141413]">
                  Your brief is in thoughtful hands.
                </h3>
                <p className="mx-auto mt-3 max-w-[420px] text-[14.5px] leading-[1.68] text-[#6d6a65]">
                  Thank you, {name}. We’ll send a tailored first draft for{' '}
                  <strong className="font-medium text-[#141413]">
                    {regionIdea} ({season})
                  </strong>{' '}
                  to {email} within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setBriefSent(false)
                    setStep(1)
                  }}
                  className="mt-8 cursor-pointer rounded-full border border-[#141413] px-6 py-2.5 text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#141413]"
                >
                  Start another brief
                </button>
              </div>
            ) : (
              <form onSubmit={handleBriefSubmit} className="mt-7 space-y-6">
                {step === 1 && (
                  <>
                    <div>
                      <label className="mb-2 block text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#787570]">
                        Where are you drawn?
                      </label>
                      <select
                        value={regionIdea}
                        onChange={(e) => setRegionIdea(e.target.value)}
                        className="w-full rounded-2xl border border-[#dfd8ce] bg-white px-4 py-3 text-[14px] text-[#141413] focus:border-[#141413] focus:outline-none"
                      >
                        <option>Open to suggestion</option>
                        {TOURS.map((t) => (
                          <option key={t.id}>{t.title}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-2 block text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#787570]">
                        Preferred season
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {[
                          'Spring / Early Summer',
                          'High Summer',
                          'Early Autumn',
                          'Flexible',
                        ].map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setSeason(s)}
                            className={`cursor-pointer rounded-full px-4 py-2 text-[12.5px] ${
                              season === s
                                ? 'bg-[#141413] text-white'
                                : 'border border-[#e3ded7] bg-white text-[#5c5955]'
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {step === 2 && (
                  <>
                    <div>
                      <label className="mb-2 block text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#787570]">
                        Preferred daily rhythm
                      </label>
                      <div className="grid gap-2.5 sm:grid-cols-3">
                        {['Unhurried', 'Gentle Walks', 'Active Trails'].map(
                          (p) => (
                            <button
                              key={p}
                              type="button"
                              onClick={() => setPace(p)}
                              className={`cursor-pointer rounded-2xl border px-4 py-3.5 text-left text-[13.5px] font-medium ${
                                pace === p
                                  ? 'border-[#141413] bg-white text-[#141413]'
                                  : 'border-[#e3ded7] text-[#6d6a65]'
                              }`}
                            >
                              {p}
                            </button>
                          )
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="mb-2 block text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#787570]">
                        Party size
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {[
                          'Solo traveler',
                          '2 travelers',
                          '3 – 5 travelers',
                          'Private group (6+)',
                        ].map((g) => (
                          <button
                            key={g}
                            type="button"
                            onClick={() => setGuests(g)}
                            className={`cursor-pointer rounded-full px-4 py-2 text-[12.5px] ${
                              guests === g
                                ? 'bg-[#141413] text-white'
                                : 'border border-[#e3ded7] bg-white text-[#5c5955]'
                            }`}
                          >
                            {g}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {step === 3 && (
                  <>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="mb-1.5 block text-[11.5px] font-medium uppercase tracking-[0.1em] text-[#787570]">
                          Your name
                        </span>
                        <input
                          required
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Clara Lindholm"
                          className="w-full rounded-xl border border-[#dfd8ce] bg-white px-4 py-2.5 text-[14px] text-[#141413] focus:border-[#141413] focus:outline-none"
                        />
                      </label>
                      <label className="block">
                        <span className="mb-1.5 block text-[11.5px] font-medium uppercase tracking-[0.1em] text-[#787570]">
                          Email address
                        </span>
                        <input
                          required
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="clara@example.com"
                          className="w-full rounded-xl border border-[#dfd8ce] bg-white px-4 py-2.5 text-[14px] text-[#141413] focus:border-[#141413] focus:outline-none"
                        />
                      </label>
                    </div>
                    <label className="block">
                      <span className="mb-1.5 block text-[11.5px] font-medium uppercase tracking-[0.1em] text-[#787570]">
                        Notes, occasions or favorite stays
                      </span>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Anniversary, love for slow trains, quiet vegetarian tables…"
                        className="w-full resize-none rounded-xl border border-[#dfd8ce] bg-white px-4 py-3 text-[14px] text-[#141413] focus:border-[#141413] focus:outline-none"
                      />
                    </label>
                    {savedTourNames.length > 0 && (
                      <div className="rounded-2xl border border-[#d6e0b8] bg-[#f7faef] p-4 text-[12.5px] text-[#425216]">
                        <strong>Attached from your shortlist:</strong>{' '}
                        {savedTourNames.join(' · ')}
                      </div>
                    )}
                  </>
                )}

                <div className="flex items-center justify-between pt-2">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3)}
                      className="cursor-pointer rounded-full border border-[#dfd8ce] bg-white px-5 py-2.5 text-[12px] font-medium text-[#141413]"
                    >
                      Back
                    </button>
                  ) : (
                    <span />
                  )}

                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3)}
                      className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-[11.5px] font-medium uppercase tracking-[0.12em] text-white"
                    >
                      <span>Continue</span>
                      <ArrowRight size={13} />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-[11.5px] font-medium uppercase tracking-[0.12em] text-white"
                    >
                      <span>Send Trip Brief</span>
                      <Check size={14} />
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>

          {/* 20-Minute Video Tea Chat Booking */}
          <div className="rounded-3xl border border-[#e6ddd4] bg-[#fdf6f2] p-7 md:p-9 lg:col-span-5">
            <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#9c9891]">
              <Calendar size={13} className="text-[#c98a54]" />
              <span>20-Minute Tea Chat</span>
            </div>
            <h2 className="mt-2 font-serif text-[31px] leading-tight text-[#141413]">
              Speak live with a designer
            </h2>
            <p className="mt-2 text-[13.5px] leading-[1.65] text-[#6d6a65]">
              No sales script — just a calm video chat over coffee or tea to
              brainstorm seasons and routes.
            </p>

            {teaBooked ? (
              <div className="mt-7 rounded-2xl border border-[#d6e0b8] bg-[#f7faef] p-6 text-[13.5px] text-[#3c4d14]">
                <strong className="block font-serif text-[22px] font-normal text-[#141413]">
                  Hold confirmed for {teaDate}
                </strong>
                <p className="mt-1.5">
                  {teaStudio} · {teaSlot}. We’ll follow up with a quiet video
                  room link.
                </p>
                <button
                  type="button"
                  onClick={() => setTeaBooked(false)}
                  className="mt-4 cursor-pointer text-[12px] font-medium underline"
                >
                  Change slot
                </button>
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.12em] text-[#9c9891]">
                    Preferred desk
                  </label>
                  <select
                    value={teaStudio}
                    onChange={(e) => setTeaStudio(e.target.value)}
                    className="w-full rounded-xl border border-[#e3d9cf] bg-white px-4 py-2.5 text-[13.5px] text-[#141413]"
                  >
                    {STUDIOS.map((s) => (
                      <option key={s.name}>{s.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.12em] text-[#9c9891]">
                    Day
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['Next Tuesday', 'Next Wednesday', 'Next Friday'].map(
                      (d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setTeaDate(d)}
                          className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] ${
                            teaDate === d
                              ? 'bg-[#141413] text-white'
                              : 'border border-[#e3d9cf] bg-white text-[#5c5955]'
                          }`}
                        >
                          {d}
                        </button>
                      )
                    )}
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.12em] text-[#9c9891]">
                    Time slot
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {TEA_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTeaSlot(slot)}
                        className={`cursor-pointer rounded-xl py-2.5 text-[12.5px] font-medium ${
                          teaSlot === slot
                            ? 'bg-[#141413] text-white'
                            : 'border border-[#e3d9cf] bg-white text-[#141413]'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setTeaBooked(true)}
                  className="mt-2 w-full cursor-pointer rounded-full bg-[#141413] py-3 text-[11.5px] font-medium uppercase tracking-[0.14em] text-white"
                >
                  Hold 20-Min Call
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section className="border-t border-[#eae6e1] bg-[#fbf9f6] py-20 md:py-24">
        <div className="mx-auto max-w-[920px] px-6 md:px-12">
          <div className="text-center">
            <p className="mb-3 text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#9c9891]">
              Good to Know
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.05] text-[#141413]">
              Common questions
            </h2>
          </div>

          <div className="mt-12 border-t border-[#e6e0d8]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = idx === openFaq
              return (
                <div key={item.q} className="border-b border-[#e6e0d8]">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left"
                  >
                    <span className="font-serif text-[25px] leading-snug text-[#141413]">
                      {item.q}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#ddd6cc] bg-white text-[#141413]">
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-6 pr-12 text-[14.5px] leading-[1.72] text-[#5c5955]">
                      {item.a}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
