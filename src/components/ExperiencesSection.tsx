import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { EXPERIENCES } from '../data/trips'

interface ExperiencesSectionProps {
  onOpenPlanner: (topic?: string) => void
}

export function ExperiencesSection({ onOpenPlanner }: ExperiencesSectionProps) {
  const [openIndex, setOpenIndex] = useState<number>(0)

  return (
    <section
      id="experiences"
      className="relative border-t border-[#eae6e1] bg-white py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1220px] px-6 md:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#9c9891]">
              Ways to Travel
            </p>
            <h2 className="font-serif text-[clamp(2.5rem,5vw,4.3rem)] leading-[1.03] tracking-[-0.025em] text-[#141413]">
              Crafted around{' '}
              <span className="text-[#7c7974]">how you</span>{' '}
              want to feel.
            </h2>
          </div>
          <p className="max-w-[360px] text-[14.5px] leading-[1.68] text-[#6d6a65]">
            Five quiet disciplines that shape every TripTour departure — from
            private botanical walks to unhurried seasonal tables.
          </p>
        </div>

        {/* Hairline Editorial Accordion */}
        <div className="mt-16 border-t border-[#eae6e1]">
          {EXPERIENCES.map((item, idx) => {
            const isOpen = idx === openIndex
            return (
              <div
                key={item.number}
                className="border-b border-[#eae6e1] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-6 py-7 text-left md:py-9"
                >
                  <div className="flex items-baseline gap-6 md:gap-10">
                    <span className="w-6 font-sans text-[12px] font-medium tracking-[0.08em] text-[#9c9891]">
                      {item.number}
                    </span>
                    <div>
                      <div className="flex items-center gap-3">
                        <span
                          className="hidden h-2 w-2 rounded-full sm:inline-block"
                          style={{ backgroundColor: item.accent }}
                        />
                        <h3 className="font-serif text-[clamp(1.7rem,3vw,2.6rem)] leading-[1.08] tracking-[-0.015em] text-[#141413]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-1 text-[13.5px] text-[#787570]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e3ded7] text-[#141413] transition-colors hover:bg-[#faf8f4]">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>

                {isOpen && (
                  <div className="grid gap-8 pb-9 pl-12 pr-4 md:grid-cols-12 md:pl-16">
                    <p className="text-[15px] leading-[1.72] text-[#5c5955] md:col-span-6">
                      {item.description}
                    </p>
                    <div className="flex flex-col justify-between gap-4 md:col-span-4 md:pl-4">
                      <div>
                        <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#9c9891]">
                          Featured regions
                        </div>
                        <div className="mt-1 text-[13.5px] text-[#141413]">
                          {item.destinations}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#9c9891]">
                          Typical rhythm
                        </div>
                        <div className="mt-1 text-[13.5px] text-[#141413]">
                          {item.typicalStay}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-end md:col-span-2 md:justify-end">
                      <button
                        type="button"
                        onClick={() => onOpenPlanner(item.title)}
                        className="cursor-pointer rounded-full border border-[#141413] px-5 py-2 text-[12px] font-medium text-[#141413] transition-all hover:bg-[#141413] hover:text-white"
                      >
                        Inquire
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
