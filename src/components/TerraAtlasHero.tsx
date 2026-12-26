import { useEffect, useState } from 'react'
import { ArrowUpRight, Compass, Heart } from 'lucide-react'
import TerraDusk from '@originkit/ui/terra-dusk'
import type { TerraPin } from '@originkit/ui/terra-dusk'
import { TOURS, type TourPlan } from '../data/tours'
import { useApp } from '../context/AppContext'
import type { RouteState } from '../types/routes'

interface TerraAtlasHeroProps {
  onNavigate: (route: RouteState) => void
}

const GLOBE_PINS: TerraPin[] = [
  { id: 'engadin-highlands', label: 'Switzerland · Engadin', lat: 46.43, lon: 9.76 },
  { id: 'zermatt-snow-rail', label: 'Switzerland · Zermatt', lat: 45.98, lon: 7.75 },
  { id: 'alpe-di-siusi', label: 'Italy · Dolomites', lat: 46.54, lon: 11.61 },
  { id: 'val-dorcia', label: 'Italy · Tuscany', lat: 43.06, lon: 11.63 },
  { id: 'amalfi-lemon-paths', label: 'Italy · Amalfi', lat: 40.63, lon: 14.6 },
  { id: 'provence-lavender', label: 'France · Provence', lat: 43.84, lon: 5.98 },
  { id: 'scottish-highlands', label: 'Scotland · Glencoe', lat: 56.68, lon: -5.1 },
  { id: 'aegean-white-light', label: 'Greece · Santorini', lat: 36.46, lon: 25.38 },
  { id: 'lofoten-midnight-sun', label: 'Norway · Lofoten', lat: 67.93, lon: 13.09 },
  { id: 'tromso-aurora-fjords', label: 'Norway · Tromsø', lat: 69.65, lon: 18.96 },
  { id: 'iceland-moss-valleys', label: 'Iceland · Highlands', lat: 64.0, lon: -19.06 },
  { id: 'kyoto-moss-gardens', label: 'Japan · Kyoto', lat: 35.01, lon: 135.77 },
  { id: 'hokkaido-flower-hills', label: 'Japan · Hokkaido', lat: 43.59, lon: 142.46 },
  { id: 'kerala-backwaters', label: 'India · Kerala', lat: 9.49, lon: 76.33 },
  { id: 'banff-winter-peaks', label: 'Canada · Banff', lat: 51.42, lon: -116.18 },
  { id: 'patagonia-lakes', label: 'Chile · Patagonia', lat: -50.94, lon: -73.41 },
  { id: 'milford-sound-fjords', label: 'New Zealand · Milford Sound', lat: -44.64, lon: 167.9 },
]

export function TerraAtlasHero({ onNavigate }: TerraAtlasHeroProps) {
  const { formatPrice, formatDistance, isWishlisted, toggleWishlist } = useApp()
  const [selectedId, setSelectedId] = useState<string>('engadin-highlands')
  const [globeSize, setGlobeSize] = useState<number>(450)

  useEffect(() => {
    const updateSize = () => {
      const w = window.innerWidth
      if (w < 640) setGlobeSize(300)
      else if (w < 1024) setGlobeSize(390)
      else if (w < 1380) setGlobeSize(450)
      else setGlobeSize(500)
    }
    updateSize()
    window.addEventListener('resize', updateSize)
    return () => window.removeEventListener('resize', updateSize)
  }, [])

  const activeTour: TourPlan =
    TOURS.find((t) => t.id === selectedId) ?? TOURS[0]
  const saved = isWishlisted(activeTour.id)

  return (
    <section
      className="relative overflow-hidden bg-[#04060d] pt-[84px] text-white"
      aria-label="TripTour Orbital Destinations Atlas"
    >
      {/* Subtle warm dusk glow behind the globe */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(48% 58% at 40% 54%, rgba(92, 138, 224, 0.16) 0%, rgba(244, 184, 164, 0.06) 42%, rgba(4, 6, 13, 0) 76%)',
        }}
        aria-hidden="true"
      />

      {/* Minimal Top Headline */}
      <div className="relative z-20 mx-auto max-w-[1360px] px-6 pt-8 md:px-12 md:pt-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#c8c4bc]">
              <Compass size={13} className="text-[#f4b8a4]" />
              <span>Global Atlas · {TOURS.length} Suggested Plans</span>
            </p>
            <h1 className="font-serif text-[clamp(2.6rem,5.2vw,4.5rem)] leading-[0.98] tracking-[-0.025em] text-white">
              Places painted in{' '}
              <span className="text-[#9e9a92]">dusk &amp; light.</span>
            </h1>
          </div>
          <p className="max-w-[330px] text-[13.5px] leading-[1.6] text-[#a9a59e]">
            Revolve the globe and click any red pin to preview that destination
            on the right.
          </p>
        </div>
      </div>

      {/* Pure Globe with Red Pins + Clean White Guidance Card */}
      <div className="relative z-20 mx-auto grid max-w-[1360px] items-center gap-8 px-6 pb-12 pt-4 lg:grid-cols-12 md:px-12">
        <div className="relative flex h-[380px] items-center justify-center overflow-hidden rounded-3xl bg-[#04060d] sm:h-[450px] lg:col-span-8 lg:h-[540px]">
          <TerraDusk
            background="#04060d"
            size={globeSize}
            stars={6}
            drag={true}
            hover={5}
            sun="cursor"
            sunAngle={181}
            daylight={84}
            speed={1.1}
            pins={GLOBE_PINS}
            activePinId={selectedId}
            onSelectPin={(id) => setSelectedId(id)}
            look={{
              clouds: 4.2,
              lights: 8.5,
              atmosphere: '#76ACFF',
            }}
            style={{
              width: '100%',
              height: '100%',
            }}
          />
        </div>

        {/* Crisp White Destination Info Panel */}
        <div className="overflow-hidden rounded-3xl border border-white/15 bg-white text-[#141413] shadow-[0_28px_80px_rgba(0,0,0,0.45)] lg:col-span-4">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#efeae3]">
            <img
              key={activeTour.id}
              src={activeTour.image}
              alt={activeTour.title}
              className="h-full w-full object-cover transition-opacity duration-300"
            />
            <span className="absolute left-3.5 top-3.5 rounded-full bg-white/92 px-3 py-1 text-[10.5px] font-medium tracking-[0.04em] text-[#141413] backdrop-blur-sm">
              {activeTour.seasonLabel}
            </span>
            <button
              type="button"
              onClick={() => toggleWishlist(activeTour.id)}
              aria-label={
                saved
                  ? `Remove ${activeTour.title} from shortlist`
                  : `Save ${activeTour.title} to shortlist`
              }
              className={`absolute right-3.5 top-3.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full backdrop-blur-sm transition-colors ${
                saved
                  ? 'bg-[#141413] text-[#f4b8a4]'
                  : 'bg-white/92 text-[#141413] hover:bg-white'
              }`}
            >
              <Heart size={15} fill={saved ? 'currentColor' : 'none'} />
            </button>
          </div>

          <div className="p-6">
            <div className="flex items-center justify-between text-[11.5px] text-[#787570]">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#ef4444]" />
                {activeTour.region}, {activeTour.country}
              </span>
              <span>{activeTour.worldRegion}</span>
            </div>

            <h2 className="mt-2 font-serif text-[29px] leading-[1.1] text-[#141413]">
              {activeTour.title}
            </h2>
            <p className="mt-2 text-[13.5px] leading-[1.62] text-[#6d6a65]">
              {activeTour.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-2 text-[11.5px] text-[#5c5955]">
              <span className="rounded-full bg-[#f6f3ee] px-3 py-1">
                {activeTour.durationLabel}
              </span>
              <span className="rounded-full bg-[#f6f3ee] px-3 py-1">
                {formatDistance(activeTour.distanceKm)}
              </span>
              <span className="rounded-full bg-[#f6f3ee] px-3 py-1">
                {activeTour.pace}
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#eae6e1] pt-4">
              <span className="text-[13px] text-[#787570]">
                From{' '}
                <strong className="font-medium text-[#141413]">
                  {formatPrice(activeTour.priceUsd)}
                </strong>
              </span>
              <button
                type="button"
                onClick={() =>
                  onNavigate({ page: 'itinerary', slug: activeTour.id })
                }
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#141413] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#2c2b29]"
              >
                <span>Full Plan</span>
                <ArrowUpRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth feather transition into the white filter & destinations grid below */}
      <div
        className="pointer-events-none h-10 w-full bg-gradient-to-b from-[#04060d] via-[#f0ebe6]/15 to-white"
        aria-hidden="true"
      />
    </section>
  )
}
