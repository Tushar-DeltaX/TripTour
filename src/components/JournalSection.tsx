import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import {
  JOURNAL_ARTICLES,
  TESTIMONIALS,
  type JournalArticle,
} from '../data/trips'

interface JournalSectionProps {
  onReadArticle: (article: JournalArticle) => void
}

export function JournalSection({ onReadArticle }: JournalSectionProps) {
  const [quoteIdx, setQuoteIdx] = useState(0)
  const activeQuote = TESTIMONIALS[quoteIdx]

  return (
    <section
      id="journal"
      className="relative border-t border-[#eae6e1] bg-[#fbf9f6] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-12">
        {/* Centered Serif Traveler Quote */}
        <div className="mx-auto max-w-[820px] pb-24 text-center">
          <p className="mb-8 text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#9c9891]">
            Traveler Voices
          </p>
          <blockquote className="min-h-[140px] font-serif text-[clamp(1.9rem,3.6vw,3.1rem)] italic leading-[1.22] tracking-[-0.015em] text-[#141413]">
            “{activeQuote.quote}”
          </blockquote>
          <div className="mt-8 text-[13.5px] font-medium text-[#141413]">
            {activeQuote.author}
          </div>
          <div className="mt-1 text-[12.5px] text-[#787570]">
            {activeQuote.journey} · {activeQuote.year}
          </div>

          {/* Quote Switcher */}
          <div className="mt-8 flex items-center justify-center gap-2.5">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.author}
                type="button"
                aria-label={`Read quote from ${item.author}`}
                onClick={() => setQuoteIdx(idx)}
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                  idx === quoteIdx
                    ? 'w-8 bg-[#141413]'
                    : 'w-2 bg-[#d5cfc7] hover:bg-[#a9a299]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="border-t border-[#eae6e1] pt-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#9c9891]">
                The Journal
              </p>
              <h2 className="font-serif text-[clamp(2.3rem,4.5vw,3.8rem)] leading-[1.05] tracking-[-0.022em] text-[#141413]">
                Stories from{' '}
                <span className="text-[#7c7974]">quiet roads.</span>
              </h2>
            </div>
            <p className="max-w-[340px] text-[14px] leading-[1.65] text-[#6d6a65]">
              Seasonal essays, packing rituals, and field dispatches written by
              our curators on the ground.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {JOURNAL_ARTICLES.map((article) => (
              <article
                key={article.id}
                onClick={() => onReadArticle(article)}
                className="group flex cursor-pointer flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#ebe6df]">
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-5 flex items-center gap-3 text-[11.5px] uppercase tracking-[0.12em] text-[#9c9891]">
                  <span>{article.category}</span>
                  <span className="h-1 w-1 rounded-full bg-[#d3cdc4]" />
                  <span>{article.readTime}</span>
                </div>
                <h3 className="mt-2.5 font-serif text-[26px] leading-[1.15] tracking-[-0.012em] text-[#141413] transition-colors group-hover:text-[#5c5954]">
                  {article.title}
                </h3>
                <p className="mt-2.5 flex-1 text-[13.5px] leading-[1.66] text-[#6d6a65]">
                  {article.excerpt}
                </p>
                <div className="mt-5 inline-flex items-center gap-2 text-[12px] font-medium text-[#141413]">
                  <span>Read dispatch</span>
                  <ArrowRight
                    size={13}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
