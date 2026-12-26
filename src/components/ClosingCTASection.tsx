import { ArrowRight } from 'lucide-react'

interface ClosingCTASectionProps {
  onOpenPlanner: () => void
  onBrowseRoutes: () => void
}

export function ClosingCTASection({
  onOpenPlanner,
  onBrowseRoutes,
}: ClosingCTASectionProps) {
  return (
    <section
      id="contact"
      className="sunset-glow-footer relative overflow-hidden border-t border-[#eae6e1] py-28 md:py-40"
    >
      <div className="relative z-10 mx-auto max-w-[780px] px-6 text-center">
        <p className="mb-5 text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#9c9891]">
          Begin Your Next Chapter
        </p>
        <h2 className="font-serif text-[clamp(2.8rem,6.4vw,5.4rem)] leading-[0.98] tracking-[-0.028em] text-[#141413]">
          Where will the{' '}
          <span className="text-[#7c7974]">next season</span>{' '}
          take you?
        </h2>
        <p className="mx-auto mt-6 max-w-[460px] text-[15.5px] leading-[1.68] text-[#6d6a65]">
          Tell us the light, pace, and landscapes you’ve been dreaming about.
          Our travel designers reply personally within one quiet business day.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={onOpenPlanner}
            className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#141413] px-7 py-3.5 text-[11.5px] font-medium uppercase tracking-[0.14em] text-white shadow-[0_12px_30px_rgba(20,20,19,0.14)] transition-all duration-300 hover:bg-[#2a2927] hover:scale-[1.02]"
          >
            <span>Plan Your Journey</span>
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>

          <button
            type="button"
            onClick={onBrowseRoutes}
            className="cursor-pointer rounded-full border border-[#d6cfc7] bg-white/80 px-7 py-3.5 text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#141413] backdrop-blur-sm transition-all hover:border-[#141413]"
          >
            Browse Routes
          </button>
        </div>
      </div>
    </section>
  )
}
