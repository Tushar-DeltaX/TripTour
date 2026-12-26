import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { Heart, Menu, Search, X } from 'lucide-react'
import ScribbleLoopNav from '@originkit/ui/scribble-loop-nav'
import { useApp } from '../context/AppContext'
import type { PageId } from '../types/routes'

interface NavbarProps {
  currentPage: PageId
  onNavigate: (page: PageId) => void
  onOpenPlanner: () => void
  onOpenSearch: () => void
  onOpenShortlist: () => void
}

const NAV_LINKS: { label: string; page: Exclude<PageId, 'home' | 'itinerary'> }[] = [
  { label: 'Destinations', page: 'destinations' },
  { label: 'Philosophy', page: 'philosophy' },
  { label: 'Experiences', page: 'experiences' },
  { label: 'Journal', page: 'journal' },
  { label: 'Contact', page: 'contact' },
]

const NAV_LABELS = NAV_LINKS.map((l) => l.label)

export function Navbar({
  currentPage,
  onNavigate,
  onOpenPlanner,
  onOpenSearch,
  onOpenShortlist,
}: NavbarProps) {
  const { wishlist, bookmarks } = useApp()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const navWrapRef = useRef<HTMLDivElement>(null)

  const savedCount = wishlist.length + bookmarks.length
  const solidSurface = scrolled || currentPage === 'destinations'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLink = (page: PageId) => {
    setMenuOpen(false)
    onNavigate(page)
  }

  const handleScribbleClick = (e: MouseEvent<HTMLDivElement>) => {
    const root = navWrapRef.current
    if (!root) return
    const spans = Array.from(root.querySelectorAll('span'))
    if (spans.length === 0) return

    const x = e.clientX
    let bestIdx = -1
    let bestDist = Infinity
    const halfGap = 20

    spans.forEach((span, idx) => {
      if (idx >= NAV_LINKS.length) return
      const rect = span.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const halfW = rect.width / 2 + halfGap
      if (x >= cx - halfW && x <= cx + halfW) {
        const dist = Math.abs(x - cx)
        if (dist < bestDist) {
          bestDist = dist
          bestIdx = idx
        }
      }
    })

    if (bestIdx >= 0) {
      handleLink(NAV_LINKS[bestIdx].page)
    }
  }

  const normalizedPage: PageId =
    currentPage === 'itinerary' ? 'destinations' : currentPage
  const activeIndex = NAV_LINKS.findIndex((l) => l.page === normalizedPage)
  const isInnerPage = activeIndex >= 0

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solidSurface
          ? 'bg-white/95 backdrop-blur-md border-b border-[#eae6e1]/90 py-2'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-5 md:px-10">
        {/* Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLink('home')}
          className="relative z-10 shrink-0 cursor-pointer font-serif text-[29px] leading-none tracking-[-0.02em] text-[#141413] transition-opacity hover:opacity-75"
          aria-label="TripTour Home"
        >
          TripTour
          <sup className="ml-0.5 font-sans text-[9px] font-medium tracking-normal text-[#787570] align-super">
            ®
          </sup>
        </button>

        {/* Centered Originkit Scribble Loop Nav (Light Sunset-Meadow Theme) */}
        <div
          ref={navWrapRef}
          onClick={handleScribbleClick}
          className="hidden lg:flex flex-1 items-center justify-center px-2"
        >
          <ScribbleLoopNav
            theme="light"
            background="transparent"
            textColor="#232220"
            strokeColor="#C98A54"
            items={NAV_LABELS}
            active={isInnerPage ? activeIndex + 1 : 1}
            size={13.5}
            gap={34}
            strokeWidth={1.7}
            speed={38}
            stretch={34}
            wobble={46}
            leave={isInnerPage ? 'return' : 'hide'}
            demo={false}
            font={{
              fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
              fontWeight: 450,
              letterSpacing: '-0.005em',
            }}
            advanced={{
              loopPadX: 112,
              loopHeight: 240,
              leadIn: 82,
              curl: 50,
              connectorSag: 10,
              moveMs: 680,
              drawMs: 520,
              strokeOpacity: 88,
              textOpacity: 82,
            }}
            style={{
              width: '100%',
              maxWidth: 680,
              height: 58,
              minWidth: 0,
              minHeight: 0,
            }}
          />

          <nav className="sr-only" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                type="button"
                aria-current={normalizedPage === link.page ? 'page' : undefined}
                onClick={() => handleLink(link.page)}
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Right Controls: Search, Shortlist, CTA */}
        <div className="hidden lg:flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Quick search (Command+K)"
            title="Search (⌘K)"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e3ded7] bg-white/80 text-[#5c5955] backdrop-blur transition-colors hover:border-[#141413] hover:text-[#141413]"
          >
            <Search size={14} />
          </button>

          <button
            type="button"
            onClick={onOpenShortlist}
            aria-label="Open saved shortlist"
            className="relative flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#e3ded7] bg-white/80 px-3 text-[#5c5955] backdrop-blur transition-colors hover:border-[#141413] hover:text-[#141413]"
          >
            <Heart
              size={14}
              fill={savedCount > 0 ? '#f4b8a4' : 'none'}
              className={savedCount > 0 ? 'text-[#c97d63]' : ''}
            />
            {savedCount > 0 && (
              <span className="text-[11.5px] font-medium text-[#141413]">
                {savedCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenPlanner}
            className="ml-1 cursor-pointer rounded-full bg-[#141413] px-5 py-2.5 text-[12.5px] font-medium tracking-[0.01em] text-white transition-all duration-200 hover:bg-[#2c2b29] hover:scale-[1.02] active:scale-[0.98]"
          >
            Plan a trip
          </button>
        </div>

        {/* Mobile / Tablet Quick Icons */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#eae6e1] bg-white/80 text-[#141413] backdrop-blur"
          >
            <Search size={16} />
          </button>
          <button
            type="button"
            onClick={onOpenShortlist}
            aria-label="Shortlist"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#eae6e1] bg-white/80 text-[#141413] backdrop-blur"
          >
            <Heart size={16} fill={savedCount > 0 ? '#f4b8a4' : 'none'} />
            {savedCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#141413] text-[9.5px] font-medium text-white">
                {savedCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#eae6e1] bg-white/80 text-[#141413] backdrop-blur"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Dropdown */}
      {menuOpen && (
        <div className="lg:hidden mx-4 mt-3 rounded-3xl border border-[#eae6e1] bg-white/95 p-6 shadow-xl backdrop-blur-lg">
          <nav className="flex flex-col gap-4" aria-label="Mobile">
            {NAV_LINKS.map((link) => {
              const isActive = normalizedPage === link.page
              return (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleLink(link.page)}
                  className={`cursor-pointer text-left font-serif text-[26px] leading-tight transition-colors hover:text-[#787570] ${
                    isActive ? 'text-[#141413]' : 'text-[#6d6a65]'
                  }`}
                >
                  {link.label}
                </button>
              )
            })}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false)
                onOpenPlanner()
              }}
              className="mt-2 w-full cursor-pointer rounded-full bg-[#141413] px-6 py-3.5 text-[13px] font-medium tracking-[0.02em] text-white"
            >
              Plan a trip
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
