import { useCallback, useEffect, useRef, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import {
  PageTransition,
  type TransitionPhase,
} from './components/PageTransition'
import { SearchModal } from './components/SearchModal'
import { ShortlistDrawer } from './components/ShortlistDrawer'
import { EssayModal } from './components/EssayModal'
import { TripPlannerModal } from './components/Modals'
import { HomePage } from './pages/HomePage'
import { DestinationsPage } from './pages/DestinationsPage'
import { ItineraryDetailPage } from './pages/ItineraryDetailPage'
import { PhilosophyPage } from './pages/PhilosophyPage'
import { ExperiencesPage } from './pages/ExperiencesPage'
import { JournalPage } from './pages/JournalPage'
import { ContactPage } from './pages/ContactPage'
import { AppProvider } from './context/AppContext'
import { TOURS, type JournalEssay } from './data/tours'
import {
  hashForRoute,
  PAGE_META,
  routeFromHash,
  type RouteState,
} from './types/routes'

function labelForRoute(route: RouteState): string {
  if (route.page === 'itinerary' && route.slug) {
    const tour = TOURS.find((t) => t.id === route.slug)
    return tour ? tour.region : 'Itinerary'
  }
  return route.page === 'itinerary' ? 'Destinations' : PAGE_META[route.page].label
}

function TripTourShell() {
  const [route, setRoute] = useState<RouteState>(() =>
    routeFromHash(window.location.hash)
  )
  const [phase, setPhase] = useState<TransitionPhase>('signing')
  const [isIntro, setIsIntro] = useState(true)
  const [transitionKey, setTransitionKey] = useState(1)
  const [transitionLabel, setTransitionLabel] = useState('Slow Travel Atelier')

  const [selectedEssay, setSelectedEssay] = useState<JournalEssay | null>(null)
  const [plannerOpen, setPlannerOpen] = useState(false)
  const [plannerDestination, setPlannerDestination] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [shortlistOpen, setShortlistOpen] = useState(false)
  const [contactPrefill, setContactPrefill] = useState('')

  const timersRef = useRef<number[]>([])
  const busyRef = useRef(true)

  const clearTimers = () => {
    for (const id of timersRef.current) window.clearTimeout(id)
    timersRef.current = []
  }

  // Initial loading / reload intro: solid black -> Signature "TripTour" -> fade out
  useEffect(() => {
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const holdMs = prefersReduced ? 360 : 1780
    const fadeOutMs = prefersReduced ? 200 : 640

    const t1 = window.setTimeout(() => setPhase('fade-out'), holdMs)
    const t2 = window.setTimeout(() => {
      setPhase('idle')
      setIsIntro(false)
      busyRef.current = false
    }, holdMs + fadeOutMs)

    timersRef.current = [t1, t2]
    return () => clearTimers()
  }, [])

  // Route-aware document title
  useEffect(() => {
    if (route.page === 'home') {
      document.title = 'TripTour® — Journeys Shaped by Wonder'
    } else if (route.page === 'itinerary' && route.slug) {
      const tour = TOURS.find((t) => t.id === route.slug)
      document.title = `TripTour® — ${tour?.title ?? 'Itinerary'}`
    } else {
      document.title = `TripTour® — ${labelForRoute(route)}`
    }
  }, [route])

  // Prevent background scrolling during black signature curtain
  useEffect(() => {
    if (phase === 'idle') return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [phase])

  // Global Cmd+K / Ctrl+K shortcut for Quick Search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const navigate = useCallback(
    (target: RouteState) => {
      if (busyRef.current) return

      setSelectedEssay(null)
      setPlannerOpen(false)
      setSearchOpen(false)
      setShortlistOpen(false)

      const sameRoute =
        target.page === route.page && (target.slug ?? '') === (route.slug ?? '')
      if (sameRoute) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }

      const prefersReduced =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches

      busyRef.current = true
      clearTimers()
      setIsIntro(false)
      setTransitionLabel(labelForRoute(target))
      setTransitionKey((k) => k + 1)
      setPhase('fade-in')

      const fadeInMs = prefersReduced ? 120 : 420
      const signMs = prefersReduced ? 350 : 1650
      const fadeOutMs = prefersReduced ? 180 : 640

      timersRef.current.push(
        window.setTimeout(() => {
          setRoute(target)
          window.history.replaceState(null, '', hashForRoute(target))
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
          setPhase('signing')
        }, fadeInMs)
      )

      timersRef.current.push(
        window.setTimeout(() => setPhase('fade-out'), fadeInMs + signMs)
      )

      timersRef.current.push(
        window.setTimeout(() => {
          setPhase('idle')
          busyRef.current = false
        }, fadeInMs + signMs + fadeOutMs)
      )
    },
    [route]
  )

  useEffect(() => {
    const onHashChange = () => {
      const target = routeFromHash(window.location.hash)
      if (
        target.page !== route.page ||
        (target.slug ?? '') !== (route.slug ?? '')
      ) {
        navigate(target)
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [route, navigate])

  const openPlanner = (destination = '') => {
    setPlannerDestination(destination)
    setPlannerOpen(true)
  }

  return (
    <div className="min-h-screen bg-white text-[#141413]">
      <Navbar
        currentPage={route.page}
        onNavigate={(page) => navigate({ page })}
        onOpenPlanner={() => openPlanner()}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenShortlist={() => setShortlistOpen(true)}
      />

      <main>
        {route.page === 'home' && (
          <HomePage
            onNavigate={navigate}
            onOpenPlanner={() => openPlanner()}
          />
        )}

        {route.page === 'destinations' && (
          <DestinationsPage onNavigate={navigate} />
        )}

        {route.page === 'itinerary' && route.slug && (
          <ItineraryDetailPage
            slug={route.slug}
            onNavigate={navigate}
            onRequestTrip={(title) => openPlanner(title)}
          />
        )}

        {route.page === 'philosophy' && (
          <PhilosophyPage onNavigate={navigate} />
        )}

        {route.page === 'experiences' && (
          <ExperiencesPage
            onNavigate={navigate}
            onRequestCustom={(summary) => openPlanner(summary)}
          />
        )}

        {route.page === 'journal' && (
          <JournalPage onOpenEssay={setSelectedEssay} />
        )}

        {route.page === 'contact' && (
          <ContactPage
            key={contactPrefill || 'contact'}
            prefillNote={contactPrefill}
          />
        )}
      </main>

      <Footer
        onNavigate={(page) => navigate({ page })}
        onOpenPlanner={() => openPlanner()}
      />

      {/* Fullscreen velvet-black fade -> Originkit Signature "TripTour" -> reveal */}
      <PageTransition
        phase={phase}
        transitionKey={transitionKey}
        destinationLabel={transitionLabel}
        startOpaque={isIntro}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
        onOpenEssay={setSelectedEssay}
      />

      <ShortlistDrawer
        open={shortlistOpen}
        onClose={() => setShortlistOpen(false)}
        onNavigate={navigate}
        onOpenEssay={setSelectedEssay}
        onAttachToInquiry={() => {
          setContactPrefill('Please share a calm proposal for the routes attached from my shortlist.')
          navigate({ page: 'contact' })
        }}
      />

      <EssayModal
        essay={selectedEssay}
        onClose={() => setSelectedEssay(null)}
      />

      <TripPlannerModal
        open={plannerOpen}
        initialDestination={plannerDestination}
        onClose={() => setPlannerOpen(false)}
      />
    </div>
  )
}

export function App() {
  return (
    <AppProvider>
      <TripTourShell />
    </AppProvider>
  )
}

export default App
