import { useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import StackedCarousel from '@originkit/ui/stacked-carousel'
import { HeroSection } from '../components/HeroSection'
import { ClosingCTASection } from '../components/ClosingCTASection'
import { SLOW_RAIL_PANORAMA, TOURS } from '../data/tours'
import { useApp } from '../context/AppContext'
import {
  renderTestimonialCard,
  type TestimonialCardData,
} from '../utils/testimonialCards'
import type { RouteState } from '../types/routes'

interface HomePageProps {
  onNavigate: (route: RouteState) => void
  onOpenPlanner: () => void
}

const CHAPTERS = [
  {
    eyebrow: '01 · Interactive Atlas',
    title: 'Eighteen places & tour plans',
    body: 'Revolve our live 3D globe with real red country pins, filter by current season, and compare two routes side by side.',
    page: 'destinations' as const,
    accent: '#91a246',
    image: TOURS.find((t) => t.id === 'alpe-di-siusi')!.image,
  },
  {
    eyebrow: '02 · Trip Composer',
    title: 'Find your ideal rhythm',
    body: 'Take our four-step vibe matcher, tune a custom trip estimate, and scrub through a calm TripTour day from dawn to dusk.',
    page: 'experiences' as const,
    accent: '#f4b8a4',
    image: SLOW_RAIL_PANORAMA,
  },
  {
    eyebrow: '03 · Field Journal',
    title: 'Essays, audio & packing rituals',
    body: 'Read seasonal dispatches with ambient wind or rail hum, and check off a tailored minimalist packing list.',
    page: 'journal' as const,
    accent: '#eab848',
    image: TOURS.find((t) => t.id === 'kyoto-moss-gardens')!.image,
  },
]

const TESTIMONIALS: TestimonialCardData[] = [
  {
    id: 'alpe-di-siusi',
    image: TOURS.find((t) => t.id === 'alpe-di-siusi')!.image,
    teaser: 'Every morning felt like a painted horizon.',
    fullQuote:
      'Every morning felt like stepping straight into a painted horizon — never rushed, never crowded, and filled with small details we still talk about a year later.',
    author: 'Clara & Thomas Lindholm',
    journey: 'Dolomites',
    year: '2026',
  },
  {
    id: 'alpine-slow-rail',
    image: TOURS.find((t) => t.id === 'alpine-slow-rail')!.image,
    teaser: 'The rare art of leaving white space in travel.',
    fullQuote:
      'TripTour understands the rare art of leaving white space in an itinerary. Sitting by the window as the train climbed past sunlit pastures was pure magic.',
    author: 'Meera Subramanian',
    journey: 'Alpine Slow Rail',
    year: '2026',
  },
  {
    id: 'kyoto-moss-gardens',
    image: TOURS.find((t) => t.id === 'kyoto-moss-gardens')!.image,
    teaser: 'Kyoto in complete stillness before dawn.',
    fullQuote:
      'We saw Kyoto in complete stillness before the city woke, drank tea overlooking wet moss, and never once checked our watches for eight whole days.',
    author: 'Daniel & Sophie Mercer',
    journey: 'Kyoto',
    year: '2025',
  },
  {
    id: 'kerala-backwaters',
    image: TOURS.find((t) => t.id === 'kerala-backwaters')!.image,
    teaser: 'Deeply restful from sunrise to misty hills.',
    fullQuote:
      'Floating along Kerala’s silent palm backwaters at golden sunrise, then waking up to misty hills in Munnar — it felt deeply restful from start to finish.',
    author: 'Aarav & Naina Kulkarni',
    journey: 'Kerala',
    year: '2026',
  },
  {
    id: 'val-dorcia',
    image: TOURS.find((t) => t.id === 'val-dorcia')!.image,
    teaser: 'A memory we will carry for decades.',
    fullQuote:
      'Dinner beneath ancient cypress trees while the Tuscan valley turned soft peach is a memory we will carry for decades. Truly effortless craft.',
    author: 'Elena & Marco Ferretti',
    journey: 'Tuscany',
    year: '2026',
  },
]

const PEEK_IDS = ['provence-lavender', 'scottish-highlands', 'amalfi-lemon-paths']

const GALLERY_IMAGES = TOURS.map((t) => t.image)
const FALLBACK_TESTIMONIAL_IMAGES = TESTIMONIALS.map((t) => t.image)

export function HomePage({ onNavigate, onOpenPlanner }: HomePageProps) {
  const { formatPrice } = useApp()
  const [hoveredQuoteIdx, setHoveredQuoteIdx] = useState(-1)
  const [galleryHoverIdx, setGalleryHoverIdx] = useState(-1)
  const [testimonialCards, setTestimonialCards] = useState<string[]>(
    FALLBACK_TESTIMONIAL_IMAGES
  )

  const peekTours = PEEK_IDS.map((id) => TOURS.find((t) => t.id === id)!).filter(
    Boolean
  )
  const hoveredQuote =
    hoveredQuoteIdx >= 0 ? TESTIMONIALS[hoveredQuoteIdx] : null
  const hoveredGalleryTour = galleryHoverIdx >= 0 ? TOURS[galleryHoverIdx] : null

  // Bake each photo + subtle dark bottom scrim + teaser + name directly onto the 3D carousel textures
  useEffect(() => {
    let cancelled = false
    const build = async () => {
      try {
        await document.fonts?.ready
      } catch {}
      const rendered = await Promise.all(
        TESTIMONIALS.map((item) =>
          renderTestimonialCard(item).catch(() => item.image)
        )
      )
      if (!cancelled) setTestimonialCards(rendered)
    }
    build()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <>
      <HeroSection onExplore={() => onNavigate({ page: 'destinations' })} />

      {/* Quiet Editorial Manifesto + 3 Chapter Gateways */}
      <section className="relative bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12">
          <div className="mx-auto max-w-[760px] text-center">
            <p className="mb-4 text-[11.5px] font-medium uppercase tracking-[0.2em] text-[#9c9891]">
              TripTour® · Independent Travel Atelier
            </p>
            <h2 className="font-serif text-[clamp(2.4rem,5.2vw,4.5rem)] leading-[1.03] tracking-[-0.024em] text-[#141413]">
              A calmer way to{' '}
              <span className="text-[#7c7974]">explore the</span>{' '}
              wide world.
            </h2>
            <p className="mx-auto mt-6 max-w-[500px] text-[15.5px] leading-[1.68] text-[#6d6a65]">
              Every page below opens a distinct chapter — from our interactive
              3D globe atlas to a bespoke trip composer and field essays.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {CHAPTERS.map((chapter) => (
              <button
                key={chapter.eyebrow}
                type="button"
                onClick={() => onNavigate({ page: chapter.page })}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#eae6e1] bg-[#fbf9f6] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#d4ccc2] hover:bg-white hover:shadow-[0_20px_50px_rgba(20,20,19,0.06)]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#efeae3]">
                  <img
                    src={chapter.image}
                    alt={chapter.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.15em] text-[#9c9891]">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: chapter.accent }}
                    />
                    {chapter.eyebrow}
                  </div>
                  <h3 className="mt-3 font-serif text-[30px] leading-[1.1] text-[#141413]">
                    {chapter.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[14px] leading-[1.66] text-[#6d6a65]">
                    {chapter.body}
                  </p>
                  <div className="mt-6 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.1em] text-[#141413]">
                    <span>Enter chapter</span>
                    <ArrowRight
                      size={13}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3D Stacked Carousel Field Gallery — Tight Split Layout (Zero Dead Space, Faster Drift) */}
      <section className="relative overflow-hidden border-t border-[#eae6e1] bg-white py-14 md:py-16">
        <div className="mx-auto grid max-w-[1380px] items-center gap-6 px-6 lg:grid-cols-12 md:px-10">
          {/* Left Editorial Column */}
          <div className="flex flex-col items-start lg:col-span-4">
            <p className="mb-3 text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#9c9891]">
              Visual Archive · 3D Gallery
            </p>
            <h2 className="font-serif text-[clamp(2.4rem,4.4vw,3.9rem)] leading-[1.02] tracking-[-0.024em] text-[#141413]">
              Postcards from{' '}
              <span className="text-[#7c7974]">quiet horizons.</span>
            </h2>
            <p className="mt-4 max-w-[360px] text-[14.5px] leading-[1.66] text-[#6d6a65]">
              All eighteen landscapes glide continuously through the deck. Hover
              any frame to bring it forward, or scroll to drift faster.
            </p>

            {/* Live hovered place caption */}
            <div className="mt-6 min-h-[52px] rounded-2xl border border-[#eae6e1] bg-[#fbf9f6] px-4 py-3 text-[13px] transition-all">
              {hoveredGalleryTour ? (
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: hoveredGalleryTour.accent }}
                  />
                  <span className="font-medium text-[#141413]">
                    {hoveredGalleryTour.region}, {hoveredGalleryTour.country}
                  </span>
                  <span className="text-[#9c9891]">·</span>
                  <span className="text-[#787570]">
                    {hoveredGalleryTour.seasonLabel}
                  </span>
                </div>
              ) : (
                <span className="text-[#9c9891]">
                  Hover any moving postcard to reveal its destination
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => onNavigate({ page: 'destinations' })}
              className="group mt-6 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#141413] px-6 py-3 text-[11.5px] font-medium uppercase tracking-[0.14em] text-white transition-all hover:bg-[#2c2b29]"
            >
              <span>Open Full Globe Atlas</span>
              <ArrowRight
                size={13}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </div>

          {/* Right Wide Brisk 3D Gallery Deck */}
          <div className="relative overflow-hidden rounded-3xl bg-[#fbf9f6] lg:col-span-8">
            <StackedCarousel
              images={GALLERY_IMAGES}
              cardWidth={520}
              cardHeight={340}
              gap={120}
              speed={62}
              direction="forward"
              camera={{ tilt: 32, angle: -14 }}
              onHoverChange={setGalleryHoverIdx}
              style={{
                width: '100%',
                height: 460,
                minWidth: 0,
                minHeight: 0,
              }}
            />
          </div>
        </div>
      </section>

      {/* Traveler Voices — Wide Centered Stacked Carousel with Testimonials Rendered Directly on Cards */}
      <section className="relative overflow-hidden border-t border-[#eae6e1] bg-[#fbf9f6] py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-6 text-center md:px-12">
          <p className="mb-3 text-[11.5px] font-medium uppercase tracking-[0.2em] text-[#9c9891]">
            Traveler Voices
          </p>
          <h2 className="font-serif text-[clamp(2.3rem,4.5vw,3.8rem)] leading-[1.04] tracking-[-0.022em] text-[#141413]">
            Stories from{' '}
            <span className="text-[#7c7974]">quiet journeys.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-[460px] text-[14.5px] leading-[1.64] text-[#6d6a65]">
            Hover over any looping postcard to open its full testimonial.
          </p>
        </div>

        {/* Wide Centered 3D Deck of 5 Testimonial Photo Cards */}
        <div className="relative mx-auto mt-8 max-w-[1380px] px-4 md:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-white/70">
            <StackedCarousel
              images={testimonialCards}
              cardWidth={520}
              cardHeight={340}
              gap={135}
              speed={48}
              direction="forward"
              camera={{ tilt: 30, angle: 6 }}
              onHoverChange={(idx) =>
                setHoveredQuoteIdx(idx >= 0 ? idx % TESTIMONIALS.length : -1)
              }
              style={{
                width: '100%',
                height: 520,
                minWidth: 0,
                minHeight: 0,
              }}
            />

            {/* Full testimonial overlay that opens effortlessly on hover (no click needed) */}
            <div
              className={`pointer-events-none absolute inset-x-0 bottom-6 z-20 flex justify-center px-4 transition-all duration-300 ${
                hoveredQuote
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-3 opacity-0'
              }`}
              aria-live="polite"
            >
              {hoveredQuote && (
                <div className="max-w-[660px] rounded-3xl border border-white/20 bg-[#121110]/88 px-7 py-6 text-center text-white shadow-[0_24px_60px_rgba(0,0,0,0.35)] backdrop-blur-md">
                  <p className="font-serif text-[clamp(1.35rem,2.4vw,1.9rem)] italic leading-[1.32] text-white">
                    “{hoveredQuote.fullQuote}”
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[12.5px]">
                    <span className="font-medium text-white">
                      {hoveredQuote.author}
                    </span>
                    <span className="text-white/45">·</span>
                    <span className="text-[#f4b8a4]">
                      {hoveredQuote.journey}
                    </span>
                    <span className="text-white/45">·</span>
                    <span className="text-white/65">{hoveredQuote.year}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Newly Added Seasonal Tour Plans Strip */}
      <section className="border-t border-[#eae6e1] bg-[#fdf6f2] py-20 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#9c9891]">
                Just Added · Suggested Plans
              </p>
              <h2 className="font-serif text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.05] tracking-[-0.022em] text-[#141413]">
                Three new paths{' '}
                <span className="text-[#7c7974]">for this season.</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'destinations' })}
              className="group inline-flex cursor-pointer items-center gap-2 self-start rounded-full border border-[#d6cfc7] bg-white px-5 py-2.5 text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#141413] transition-colors hover:border-[#141413]"
            >
              <span>See all {TOURS.length} tours</span>
              <ArrowRight
                size={13}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </button>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {peekTours.map((tour) => (
              <article
                key={tour.id}
                onClick={() => onNavigate({ page: 'itinerary', slug: tour.id })}
                className="group flex cursor-pointer flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#efeae3]">
                  <img
                    src={tour.image}
                    alt={`${tour.title} in ${tour.country}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <span className="absolute right-4 bottom-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#141413] shadow-sm transition-all group-hover:bg-[#141413] group-hover:text-white">
                    <ArrowUpRight size={15} />
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between text-[12px] text-[#787570]">
                  <span>
                    {tour.region}, {tour.country}
                  </span>
                  <span>{tour.durationLabel}</span>
                </div>
                <h3 className="mt-1.5 font-serif text-[28px] leading-tight text-[#141413]">
                  {tour.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] text-[#6d6a65]">
                  From{' '}
                  <strong className="font-medium text-[#141413]">
                    {formatPrice(tour.priceUsd)}
                  </strong>{' '}
                  · Best {tour.seasonLabel}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTASection
        onOpenPlanner={onOpenPlanner}
        onBrowseRoutes={() => onNavigate({ page: 'destinations' })}
      />
    </>
  )
}
