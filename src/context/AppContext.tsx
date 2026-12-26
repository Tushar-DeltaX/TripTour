import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

export type CurrencyCode = 'USD' | 'EUR' | 'INR'
export type DistanceUnit = 'km' | 'mi'

interface AppContextValue {
  currency: CurrencyCode
  setCurrency: (c: CurrencyCode) => void
  distanceUnit: DistanceUnit
  setDistanceUnit: (u: DistanceUnit) => void
  formatPrice: (usd: number) => string
  formatDistance: (km: number) => string
  wishlist: string[]
  toggleWishlist: (id: string) => void
  isWishlisted: (id: string) => boolean
  bookmarks: string[]
  toggleBookmark: (id: string) => void
  isBookmarked: (id: string) => boolean
  checkedPacking: Record<string, boolean>
  togglePackingItem: (key: string) => void
  resetPackingForTour: (tourId: string) => void
}

const RATES: Record<CurrencyCode, { symbol: string; mult: number }> = {
  USD: { symbol: '$', mult: 1 },
  EUR: { symbol: '€', mult: 0.92 },
  INR: { symbol: '₹', mult: 83.5 },
}

const AppContext = createContext<AppContextValue | null>(null)

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<CurrencyCode>(() =>
    readStorage<CurrencyCode>('triptour_currency', 'USD')
  )
  const [distanceUnit, setDistanceUnit] = useState<DistanceUnit>(() =>
    readStorage<DistanceUnit>('triptour_unit', 'km')
  )
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>('triptour_wishlist', [])
  )
  const [bookmarks, setBookmarks] = useState<string[]>(() =>
    readStorage<string[]>('triptour_bookmarks', [])
  )
  const [checkedPacking, setCheckedPacking] = useState<Record<string, boolean>>(
    () => readStorage<Record<string, boolean>>('triptour_packing', {})
  )

  useEffect(() => {
    try {
      window.localStorage.setItem('triptour_currency', JSON.stringify(currency))
    } catch {}
  }, [currency])

  useEffect(() => {
    try {
      window.localStorage.setItem('triptour_unit', JSON.stringify(distanceUnit))
    } catch {}
  }, [distanceUnit])

  useEffect(() => {
    try {
      window.localStorage.setItem('triptour_wishlist', JSON.stringify(wishlist))
    } catch {}
  }, [wishlist])

  useEffect(() => {
    try {
      window.localStorage.setItem('triptour_bookmarks', JSON.stringify(bookmarks))
    } catch {}
  }, [bookmarks])

  useEffect(() => {
    try {
      window.localStorage.setItem(
        'triptour_packing',
        JSON.stringify(checkedPacking)
      )
    } catch {}
  }, [checkedPacking])

  const formatPrice = (usd: number) => {
    const r = RATES[currency]
    const converted = Math.round((usd * r.mult) / 10) * 10
    const formatted =
      currency === 'INR'
        ? converted.toLocaleString('en-IN')
        : converted.toLocaleString('en-US')
    return `${r.symbol}${formatted}`
  }

  const formatDistance = (km: number) => {
    if (distanceUnit === 'mi') {
      return `${Math.round(km * 0.621371)} mi`
    }
    return `${km} km`
  }

  const toggleWishlist = (id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const togglePackingItem = (key: string) => {
    setCheckedPacking((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const resetPackingForTour = (tourId: string) => {
    setCheckedPacking((prev) => {
      const next: Record<string, boolean> = {}
      for (const [k, v] of Object.entries(prev)) {
        if (!k.startsWith(`${tourId}:`)) next[k] = v
      }
      return next
    })
  }

  return (
    <AppContext.Provider
      value={{
        currency,
        setCurrency,
        distanceUnit,
        setDistanceUnit,
        formatPrice,
        formatDistance,
        wishlist,
        toggleWishlist,
        isWishlisted: (id) => wishlist.includes(id),
        bookmarks,
        toggleBookmark,
        isBookmarked: (id) => bookmarks.includes(id),
        checkedPacking,
        togglePackingItem,
        resetPackingForTour,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
