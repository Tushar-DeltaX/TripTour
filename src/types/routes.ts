export type PageId =
  | 'home'
  | 'destinations'
  | 'itinerary'
  | 'philosophy'
  | 'experiences'
  | 'journal'
  | 'contact'

export interface RouteState {
  page: PageId
  slug?: string
}

export const PAGE_META: Record<Exclude<PageId, 'itinerary'>, { label: string; hash: string }> = {
  home: { label: 'Home', hash: '#/' },
  destinations: { label: 'Destinations', hash: '#/destinations' },
  philosophy: { label: 'Philosophy', hash: '#/philosophy' },
  experiences: { label: 'Experiences', hash: '#/experiences' },
  journal: { label: 'Journal', hash: '#/journal' },
  contact: { label: 'Contact', hash: '#/contact' },
}

export function routeFromHash(hash: string): RouteState {
  const clean = hash.replace(/^#\/?/, '').trim()
  if (!clean) return { page: 'home' }

  const [head, ...rest] = clean.split('/')
  const lower = head.toLowerCase()

  if (lower === 'destinations' && rest.length > 0 && rest[0]) {
    return { page: 'itinerary', slug: rest[0] }
  }
  if (
    lower === 'destinations' ||
    lower === 'philosophy' ||
    lower === 'experiences' ||
    lower === 'journal' ||
    lower === 'contact'
  ) {
    return { page: lower }
  }
  return { page: 'home' }
}

export function hashForRoute(route: RouteState): string {
  if (route.page === 'itinerary' && route.slug) {
    return `#/destinations/${route.slug}`
  }
  if (route.page === 'itinerary') {
    return '#/destinations'
  }
  return PAGE_META[route.page].hash
}
