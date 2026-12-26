import { useState, type FormEvent } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { useApp, type CurrencyCode, type DistanceUnit } from '../context/AppContext'
import type { PageId } from '../types/routes'

interface FooterProps {
  onNavigate: (page: PageId) => void
  onOpenPlanner: () => void
}

export function Footer({ onNavigate, onOpenPlanner }: FooterProps) {
  const { currency, setCurrency, distanceUnit, setDistanceUnit } = useApp()
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="border-t border-[#eae6e1] bg-white pt-20 pb-12">
      <div className="mx-auto max-w-[1320px] px-6 md:px-12">
        <div className="grid gap-14 pb-16 md:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer font-serif text-[34px] leading-none tracking-[-0.02em] text-[#141413]"
            >
              TripTour
              <sup className="ml-0.5 font-sans text-[10px] font-medium text-[#787570] align-super">
                ®
              </sup>
            </button>
            <p className="mt-4 max-w-[340px] text-[14px] leading-[1.68] text-[#6d6a65]">
              An independent travel atelier crafting slow, intentional journeys
              across Europe, Japan, and the quiet corners of the North.
            </p>

            {/* Minimal Pill Newsletter */}
            <div className="mt-8">
              <p className="mb-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#9c9891]">
                Seasonal Letters
              </p>
              {subscribed ? (
                <div className="inline-flex items-center gap-2 rounded-full border border-[#d6e0b8] bg-[#f7faef] px-4 py-2.5 text-[13px] text-[#425216]">
                  <Check size={14} />
                  <span>Thank you — our next seasonal letter is on its way.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="flex max-w-[360px] items-center rounded-full border border-[#e3ded7] bg-[#fbf9f6] p-1.5 pl-4 transition-colors focus-within:border-[#141413]"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    aria-label="Email address for seasonal travel letters"
                    className="w-full bg-transparent text-[13.5px] text-[#141413] placeholder:text-[#9c9891] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#141413] text-white transition-transform hover:scale-105"
                  >
                    <ArrowRight size={14} />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-7 md:pl-12">
            <div>
              <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#9c9891]">
                Explore
              </h3>
              <ul className="mt-4 space-y-3 text-[13.5px] text-[#5c5955]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('destinations')}
                    className="cursor-pointer transition-colors hover:text-[#141413]"
                  >
                    Interactive Atlas
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('experiences')}
                    className="cursor-pointer transition-colors hover:text-[#141413]"
                  >
                    Trip Composer
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('journal')}
                    className="cursor-pointer transition-colors hover:text-[#141413]"
                  >
                    Field Journal
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('journal')}
                    className="cursor-pointer transition-colors hover:text-[#141413]"
                  >
                    Packing Ritual
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#9c9891]">
                Atelier
              </h3>
              <ul className="mt-4 space-y-3 text-[13.5px] text-[#5c5955]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('philosophy')}
                    className="cursor-pointer transition-colors hover:text-[#141413]"
                  >
                    Philosophy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('philosophy')}
                    className="cursor-pointer transition-colors hover:text-[#141413]"
                  >
                    Carbon Ledger
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenPlanner}
                    className="cursor-pointer transition-colors hover:text-[#141413]"
                  >
                    Bespoke Trips
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="cursor-pointer transition-colors hover:text-[#141413]"
                  >
                    Concierge &amp; FAQ
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#9c9891]">
                Preferences
              </h3>
              <div className="mt-4 space-y-3">
                <div className="flex gap-1.5">
                  {(['USD', 'EUR', 'INR'] as CurrencyCode[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setCurrency(code)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                        currency === code
                          ? 'bg-[#141413] text-white'
                          : 'border border-[#e3ded7] text-[#6d6a65] hover:border-[#141413]'
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
                <div className="flex gap-1.5">
                  {(['km', 'mi'] as DistanceUnit[]).map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => setDistanceUnit(u)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                        distanceUnit === u
                          ? 'bg-[#141413] text-white'
                          : 'border border-[#e3ded7] text-[#6d6a65] hover:border-[#141413]'
                      }`}
                    >
                      {u}
                    </button>
                  ))}
                </div>
                <p className="pt-1 text-[12px] text-[#9c9891]">
                  Zurich · Kyoto · Lisbon
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#eae6e1] pt-8 text-[12px] text-[#9c9891] sm:flex-row sm:items-center">
          <p>© 2026 TripTour® — Independent Travel Atelier. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Carbon Ledger</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
