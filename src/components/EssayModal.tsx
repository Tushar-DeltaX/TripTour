import { useEffect, useRef, useState } from 'react'
import { Bookmark, X } from 'lucide-react'
import type { JournalEssay } from '../data/tours'
import { useApp } from '../context/AppContext'

interface EssayModalProps {
  essay: JournalEssay | null
  onClose: () => void
}

export function EssayModal({ essay, onClose }: EssayModalProps) {
  const { isBookmarked, toggleBookmark } = useApp()
  const scrollRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!essay) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [essay, onClose])

  if (!essay) return null

  const saved = isBookmarked(essay.id)

  const onScroll = () => {
    const el = scrollRef.current
    if (!el) return
    const max = el.scrollHeight - el.clientHeight
    setProgress(max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 100)
  }

  return (
    <div
      className="fixed inset-0 z-[105] flex items-center justify-center bg-[#141413]/42 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="essay-modal-title"
      onClick={onClose}
    >
      <article
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[88vh] w-full max-w-[700px] flex-col overflow-hidden rounded-3xl border border-[#eae6e1] bg-white shadow-2xl"
      >
        {/* Reading Progress Bar */}
        <div className="h-[3px] w-full bg-[#f1ece5]">
          <div
            className="h-full bg-[#c98a54] transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="absolute right-5 top-5 z-10 flex gap-2">
          <button
            type="button"
            onClick={() => toggleBookmark(essay.id)}
            aria-label={saved ? 'Remove bookmark' : 'Bookmark essay'}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/92 text-[#141413] shadow backdrop-blur hover:bg-white"
          >
            <Bookmark size={15} fill={saved ? '#141413' : 'none'} />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close essay"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/92 text-[#141413] shadow backdrop-blur hover:bg-white"
          >
            <X size={16} />
          </button>
        </div>

        <div
          ref={scrollRef}
          onScroll={onScroll}
          className="overflow-y-auto"
        >
          <div className="aspect-[16/9] w-full overflow-hidden bg-[#efeae3]">
            <img
              src={essay.image}
              alt={essay.title}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="p-8 md:p-11">
            <div className="flex flex-wrap items-center gap-3 text-[11.5px] uppercase tracking-[0.14em] text-[#9c9891]">
              <span>{essay.category}</span>
              <span className="h-1 w-1 rounded-full bg-[#d3cdc4]" />
              <span>{essay.date}</span>
              <span className="h-1 w-1 rounded-full bg-[#d3cdc4]" />
              <span>{essay.readTime}</span>
            </div>

            <h2
              id="essay-modal-title"
              className="mt-4 font-serif text-[clamp(2rem,4vw,2.9rem)] leading-[1.08] tracking-[-0.02em] text-[#141413]"
            >
              {essay.title}
            </h2>
            <p className="mt-3 text-[13px] text-[#787570]">
              By {essay.author}
            </p>

            <div className="mt-7 space-y-5 text-[15.5px] leading-[1.8] text-[#45433e]">
              {essay.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}
